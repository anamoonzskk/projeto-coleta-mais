import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;

export const supabaseConfigured = Boolean(supabaseUrl && supabaseKey);
export const supabaseConfigurationError =
  'Configure VITE_SUPABASE_URL and VITE_SUPABASE_PUBLISHABLE_KEY para habilitar os recursos do Supabase.';

function createUnavailableSupabase() {
  const configurationError = new Error(supabaseConfigurationError);

  const unavailableResult = {
    data: null,
    error: configurationError,
  };

  const queryProxy = new Proxy(
    {},
    {
      get(_target, property) {
        if (property === 'then') {
          return (resolve) => resolve({ data: [], error: configurationError });
        }

        return () => queryProxy;
      },
    },
  );

  const auth = {
    getUser: async () => ({ data: { user: null }, error: configurationError }),
    signInWithPassword: async () => ({ data: null, error: configurationError }),
    signOut: async () => unavailableResult,
    onAuthStateChange: () => ({
      data: {
        subscription: {
          unsubscribe: () => undefined,
        },
      },
    }),
  };

  return new Proxy(
    {},
    {
      get(_target, property) {
        if (property === 'auth') return auth;
        if (property === 'from') return () => queryProxy;
        if (property === 'channel') return () => queryProxy;
        if (property === 'removeChannel') return () => undefined;
        if (property === 'storage') {
          return {
            from: () => ({
              upload: async () => unavailableResult,
              getPublicUrl: () => ({ data: { publicUrl: '' } }),
            }),
          };
        }
        if (property === 'functions') {
          return {
            invoke: async () => unavailableResult,
          };
        }
        return queryProxy;
      },
    },
  );
}

export const supabase = supabaseConfigured
  ? createClient(supabaseUrl, supabaseKey)
  : createUnavailableSupabase();