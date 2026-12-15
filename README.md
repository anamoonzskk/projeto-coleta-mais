

# Coleta+ | Sistema Informativo de Coleta de Resíduos

> Tecnologia a serviço de uma cidade mais sustentável.

## Sobre o projeto

O Coleta+ é uma aplicação web desenvolvida para facilitar o acesso da população às informações sobre o serviço de coleta de resíduos no município de Esteio – RS.

A plataforma permite consultar os dias e horários de coleta, acompanhar avisos, visualizar informações em um mapa interativo, registrar ocorrências e acessar orientações sobre o descarte correto de resíduos.

Além disso, o sistema possui um assistente virtual, denominado ColetaBot, e um painel administrativo integrado a um banco de dados, permitindo o gerenciamento das informações disponibilizadas à população.

## Problema identificado

A dificuldade de acesso às informações sobre os dias e horários da coleta de resíduos, assim como a ausência de informações centralizadas sobre atrasos e interrupções, pode prejudicar a organização da rotina dos moradores e contribuir para o acúmulo de resíduos nos espaços públicos.

Também foi identificada a necessidade de um canal de comunicação que permita aos moradores registrar problemas relacionados ao serviço de coleta.

## Objetivo do projeto

Desenvolver uma aplicação web que facilite a comunicação entre a população e os responsáveis pela coleta de resíduos, disponibilizando informações claras, organizadas e acessíveis.

O projeto busca contribuir para:

- Melhor organização da rotina dos moradores.
- Prevenção do acúmulo de resíduos nas ruas.
- Facilidade no acesso às informações.
- Melhoria da comunicação com a população.
- Incentivo à sustentabilidade e à responsabilidade ambiental.
- Digitalização do gerenciamento das informações.
- Fortalecimento da participação cidadã.

## Proposta do MVP

O MVP (Produto Mínimo Viável) consiste em uma aplicação web funcional, com recursos essenciais para informar e orientar os moradores, além de permitir o gerenciamento administrativo das informações.

A aplicação é dividida em duas áreas: pública e administrativa.

## Área pública

A área pública pode ser acessada pelos moradores sem a necessidade de realizar login.

### Funcionalidades

- Página inicial informativa.
- Consulta dos dias e horários da coleta de resíduos.
- Pesquisa e filtragem de informações por bairro.
- Visualização de avisos sobre alterações na coleta.
- Mapa interativo com avisos geográficos.
- Registro de ocorrências relacionadas ao serviço.
- Informações sobre ecopontos.
- Orientações sobre o descarte correto de resíduos.
- Atendimento pelo assistente virtual ColetaBot.
- Navegação entre as páginas da aplicação.

### Consulta de cronogramas

Permite que os moradores pesquisem seu bairro e consultem as informações disponíveis sobre os dias e horários da coleta de resíduos.

### Mapa interativo

Permite visualizar avisos relacionados a determinadas regiões do município, facilitando a identificação de alterações, interrupções e situações que possam afetar a coleta.

### Registro de ocorrências

Permite que os moradores registrem problemas relacionados ao serviço de coleta por meio de um formulário integrado ao banco de dados.

As ocorrências são disponibilizadas no painel administrativo para análise e acompanhamento.

### ColetaBot

O ColetaBot é um assistente virtual desenvolvido para auxiliar os usuários, esclarecer dúvidas relacionadas à coleta de resíduos e facilitar o acesso às informações da plataforma.

## Painel administrativo

O sistema possui uma área administrativa protegida por autenticação, destinada aos usuários autorizados a gerenciar as informações da aplicação.

### Gerenciamento de ocorrências

- Visualização das ocorrências registradas pelos moradores.
- Consulta das informações de cada ocorrência.
- Atualização do status das ocorrências.
- Acompanhamento das solicitações recebidas.

Os status disponíveis são:

- Pendente.
- Em andamento.
- Resolvido.

### Gerenciamento de avisos

- Cadastro de novos avisos.
- Edição de avisos existentes.
- Exclusão de avisos.
- Disponibilização dos avisos na área pública.

### Gerenciamento de avisos no mapa

- Cadastro de avisos associados a regiões do município.
- Definição do título, tipo e descrição dos avisos.
- Gerenciamento dos avisos exibidos no mapa interativo.
- Disponibilização das informações na área pública.

### Gerenciamento de cronogramas

- Cadastro de informações sobre a coleta.
- Edição das informações existentes.
- Exclusão de registros.
- Organização dos cronogramas por bairro e dia da semana.
- Atualização das informações exibidas na área pública.

## Tecnologias utilizadas

| Tecnologia | Finalidade |
| --- | --- |
| HTML5 | Estruturação da interface |
| CSS3 | Estilização e identidade visual |
| JavaScript | Lógica e funcionalidades |
| React.js | Desenvolvimento de interfaces e componentes |
| Vite | Ambiente de desenvolvimento e geração do build |
| Supabase | Banco de dados, autenticação e integração de dados |
| PostgreSQL | Armazenamento e gerenciamento das informações |
| Git | Versionamento de código |
| GitHub | Armazenamento e colaboração no código |
| Figma | Prototipação e planejamento visual |
| Vercel | Hospedagem e publicação da aplicação |

## Arquitetura da aplicação

O Coleta+ utiliza uma arquitetura baseada em componentes React, integrados aos serviços disponibilizados pelo Supabase.

A arquitetura é organizada nas seguintes camadas:

- **Front-end:** interface desenvolvida com React.js, JavaScript e CSS.
- **Integração:** comunicação entre a aplicação e os serviços do Supabase.
- **Backend:** gerenciamento de dados, autenticação e controle de acesso pelo Supabase.
- **Banco de dados:** armazenamento das informações em PostgreSQL.
- **Hospedagem:** publicação da aplicação na Vercel.
- **Versionamento:** gerenciamento do código-fonte com Git e GitHub.

Essa estrutura facilita a manutenção, a organização do código e a implementação de novas funcionalidades.

## Banco de dados

O projeto utiliza o Supabase, uma plataforma de backend baseada em PostgreSQL, para armazenar e gerenciar as informações da aplicação.

### Principais grupos de dados

| Dados | Finalidade |
| --- | --- |
| Administradores | Controle de acesso administrativo |
| Ocorrências | Armazenamento das ocorrências registradas |
| Avisos | Armazenamento dos comunicados publicados |
| Cronogramas | Armazenamento dos dias e horários de coleta |
| Avisos geográficos | Armazenamento das informações exibidas no mapa |

As informações são integradas à aplicação, permitindo que as alterações realizadas no painel administrativo sejam disponibilizadas na área pública sem a necessidade de modificar diretamente o código-fonte.

## Segurança

Foram implementados mecanismos de segurança para proteger os dados e restringir o acesso às funcionalidades administrativas.

### Recursos implementados

- Autenticação de administradores pelo Supabase Auth.
- Controle de acesso baseado nas permissões dos usuários.
- Proteção do painel administrativo.
- Row Level Security (RLS) nas tabelas do banco de dados.
- Políticas de acesso conforme as operações permitidas.
- Validação dos campos no registro de ocorrências.
- Definição automática do status inicial das ocorrências como Pendente.
- Utilização de variáveis de ambiente.
- Configuração do arquivo `.gitignore`.
- Utilização da chave pública do Supabase na aplicação.

Os moradores podem consultar cronogramas, visualizar avisos e registrar ocorrências, enquanto o gerenciamento das informações é restrito aos administradores autorizados.

## Identidade visual

A identidade visual do Coleta+ foi desenvolvida com foco na sustentabilidade, na organização e na facilidade de utilização.

### Características visuais

- Paleta de cores inspirada na natureza.
- Predominância de tons verdes.
- Interface limpa e organizada.
- Padronização dos componentes.
- Hierarquia visual das informações.
- Navegação intuitiva.
- Utilização de cards, botões, ícones e formulários.

A proposta visual busca transmitir responsabilidade ambiental, confiança e praticidade.

## Público de impacto

O principal público do Coleta+ são os moradores do município de Esteio.

A plataforma também possui potencial para beneficiar:

- Equipes responsáveis pela coleta de resíduos.
- Administração pública municipal.
- Comunidade local.
- Meio ambiente.

## Acesso à aplicação

O Coleta+ está hospedado na Vercel, permitindo o acesso diretamente pelo navegador, sem a necessidade de instalar dependências ou configurar um ambiente de desenvolvimento.

### Área pública

[Acessar o Coleta+](https://coleta-mais-esteio.vercel.app)

A área pública permite consultar cronogramas, visualizar avisos, acessar o mapa interativo, registrar ocorrências e utilizar o ColetaBot.

### Painel administrativo

A área administrativa está integrada à aplicação e possui acesso restrito aos usuários autorizados, mediante autenticação pelo Supabase.

## Hospedagem e publicação

A aplicação utiliza a Vercel como plataforma de hospedagem, integrada ao repositório do GitHub.

O banco de dados e o sistema de autenticação são gerenciados pelo Supabase.

As atualizações realizadas no código e enviadas à branch de produção podem ser publicadas automaticamente pela Vercel, conforme a configuração do projeto.

## Como executar o projeto localmente

### Pré-requisitos

- Node.js.
- npm.
- Git.
- Projeto configurado no Supabase.

### 1. Clone o repositório

```bash
git clone https://github.com/anamoonzskk/projeto-coleta-mais.git
```

### 2. Acesse a pasta da aplicação

```bash
cd projeto-coleta-mais
cd "coleta+"
```

### 3. Instale as dependências

```bash
npm install
```

### 4. Configure as variáveis de ambiente

Crie um arquivo `.env` na pasta da aplicação, onde está localizado o arquivo `package.json`, e adicione as seguintes variáveis:

```env
VITE_SUPABASE_URL=SUA_URL_DO_SUPABASE
VITE_SUPABASE_PUBLISHABLE_KEY=SUA_CHAVE_PUBLICA
```

Utilize as informações fornecidas pelo painel do Supabase.

O banco de dados também deve possuir as tabelas, políticas de acesso e configurações necessárias ao funcionamento da aplicação.

Não utilize chaves privadas ou administrativas no front-end e não envie arquivos `.env` contendo configurações sensíveis ao repositório.

### 5. Execute a aplicação

```bash
npm run dev
```

### 6. Acesse o sistema

Área pública:

```text
http://localhost:5173/#inicio
```

Painel administrativo:

```text
http://localhost:5173/#admin
```

O acesso administrativo exige uma conta autorizada no Supabase.

Caso a porta padrão esteja ocupada, utilize o endereço informado pelo Vite no terminal.

## Build do projeto

Para gerar a versão de produção da aplicação, execute:

```bash
npm run build
```

Para visualizar a versão de produção localmente, execute:

```bash
npm run preview
```

## Status do projeto

**MVP desenvolvido e publicado.**

- [x] Pesquisa e levantamento de informações.
- [x] Planejamento do projeto.
- [x] Prototipação das interfaces.
- [x] Desenvolvimento do front-end.
- [x] Estruturação do banco de dados.
- [x] Integração com Supabase.
- [x] Consulta de cronogramas de coleta.
- [x] Sistema de avisos.
- [x] Mapa interativo.
- [x] Registro de ocorrências.
- [x] Painel administrativo.
- [x] Autenticação de administradores.
- [x] Implementação do ColetaBot.
- [x] Versionamento com Git e GitHub.
- [x] Publicação na Vercel.

## Possíveis melhorias futuras

- Ampliação dos recursos de acessibilidade.
- Melhorias contínuas de segurança e desempenho.
- Implementação de indicadores administrativos.
- Desenvolvimento de relatórios estatísticos sobre ocorrências.
- Aprimoramento do assistente virtual ColetaBot.
- Possível integração com sistemas oficiais da administração municipal.
- Expansão da plataforma para outros municípios.

## Integrantes da equipe

| Integrante | Área de atuação |
| --- | --- |
| Isabeli Pinter | Pesquisa e documentação |
| João Pedro Latorre Silveira | Design e interface |
| Luana Caroline Moreira Vargas | Programação e dados |

### Pesquisa e documentação

- Levantamento de informações.
- Elaboração de relatórios.
- Organização da documentação e do README.
- Suporte à equipe.

### Design e interface

- Definição da identidade visual.
- Escolha da paleta de cores.
- Design das interfaces.
- Composição dos layouts.
- Organização visual da plataforma.

### Programação e dados

- Desenvolvimento das funcionalidades.
- Estruturação do banco de dados.
- Integração com Supabase.
- Implementação da lógica da aplicação.
- Configuração e manutenção dos recursos técnicos.

## Objetivo acadêmico

Este projeto faz parte de uma atividade acadêmica e tem como objetivo aplicar conhecimentos relacionados a:

- Desenvolvimento web.
- Desenvolvimento de aplicações com React.js.
- Programação em JavaScript.
- Prototipação e design de interfaces.
- Experiência do usuário (UX/UI).
- Banco de dados.
- Integração entre front-end e backend.
- Autenticação e segurança.
- Organização e gerenciamento de projetos.
- Trabalho em equipe.
- Versionamento de código com Git e GitHub.
- Publicação de aplicações web.

## Impacto social e ambiental

O Coleta+ busca utilizar a tecnologia como ferramenta para melhorar a comunicação com a população, incentivar práticas sustentáveis e contribuir para uma cidade mais limpa e organizada.

A centralização das informações sobre a coleta de resíduos possui potencial para facilitar a rotina dos moradores, incentivar o descarte adequado e fortalecer a participação cidadã.

---

<div align="center">

**Coleta+**

**Tecnologia a serviço de uma cidade mais sustentável.**

Tecnologia • Sustentabilidade • Responsabilidade ambiental

Desenvolvido como projeto acadêmico — 2026.

</div>

