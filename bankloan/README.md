# 🏦 Bankloan — Banco Horizonte

Aplicação web para cadastro e acompanhamento de solicitações de empréstimo. O projeto apresenta uma experiência responsiva para clientes e equipes do Banco Horizonte, com formulários, consulta de solicitações e atualização de status.

> 🎓 Projeto educacional desenvolvido com Angular e Bootstrap. A aplicação utiliza uma API externa de demonstração; não informe dados financeiros ou pessoais reais.

## 🎯 Sobre o projeto

O Bankloan reúne as principais etapas de uma solicitação de crédito em uma interface simples: o cliente pode criar uma conta, preencher seus dados pessoais e financeiros e enviar uma solicitação. Usuários autenticados também podem consultar os pedidos disponíveis de acordo com seu perfil.

A interface da lista permite buscar solicitações por número do cartão ou e-mail, filtrar por status e ordenar por data. A busca e o filtro de status são aplicados ao conjunto de dados carregado após clicar em **Filtrar solicitações**; a ordenação pode ser alterada entre mais recentes e mais antigas.

### ✨ Funcionalidades

- 🏠 Página inicial com apresentação do Banco Horizonte e acesso às principais áreas.
- 👤 Cadastro de clientes e login integrados à API.
- 📝 Formulário de solicitação com informações pessoais, profissionais e financeiras.
- 🏦 Registro de empréstimos existentes, com possibilidade de adicionar itens ao formulário.
- 📄 Lista de solicitações em cartões, com conteúdo adaptado ao perfil do usuário.
- 🔎 Busca por número do cartão ou e-mail e filtro por status.
- 🗓️ Ordenação das solicitações por data, da mais recente à mais antiga.
- ✅ Ações para aprovar ou rejeitar solicitações, conforme status e perfil.
- 📱 Layout responsivo construído com Bootstrap.

## 🎓 O que aprendemos neste projeto

- 🧩 Organização de uma aplicação Angular em componentes standalone, páginas, modelos e serviços.
- 🧭 Configuração de rotas e navegação entre telas.
- 📋 Construção de formulários reativos e formulários orientados a template.
- 🔌 Integração com endpoints HTTP e tratamento de respostas assíncronas com RxJS.
- 🔄 Uso de Signals para manter e atualizar dados exibidos na interface.
- 🛂 Exibição de informações e ações de acordo com o perfil do usuário.
- 🎨 Criação de interfaces responsivas com utilitários e componentes do Bootstrap.
- 🧪 Escrita e execução de testes unitários com Vitest e o ambiente de testes do Angular.

## 🛠️ Tecnologias utilizadas

| Tecnologia  | Versão declarada | Utilização                                        |
| ----------- | ---------------- | ------------------------------------------------- |
| Angular     | `^22.2.0`        | Framework da aplicação e componentes de interface |
| Angular CLI | `^22.2.4`        | Servidor local, build e execução dos testes       |
| TypeScript  | `~6.0.2`         | Linguagem principal                               |
| Bootstrap   | `^5.3.8`         | Layout responsivo e estilos utilitários           |
| RxJS        | `~7.8.0`         | Operações assíncronas e comunicação HTTP          |
| Vitest      | `^5.0.0`         | Runner de testes unitários                        |
| jsdom       | `^30.0.0`        | Ambiente DOM usado nos testes                     |
| npm         | `11.17.0`        | Gerenciador de pacotes indicado no projeto        |

## 📋 Pré-requisitos e dependências

- 🟢 [Node.js](https://nodejs.org/) em uma versão compatível com Angular 22.
- 📦 npm instalado com o Node.js. O projeto declara npm `11.17.0` em `package.json`.
- 🌿 Git para clonar o repositório.
- 🌐 Acesso à internet para instalar dependências e comunicar com a API configurada.

Consulte a [tabela oficial de compatibilidade do Angular](https://angular.dev/reference/versions) para confirmar a versão de Node.js adequada ao seu ambiente.

As dependências são instaladas localmente com `npm install`. Não é necessário instalar o Angular CLI globalmente; os scripts npm usam as ferramentas locais do projeto.

## 🚀 Como clonar, instalar e executar

O diretório `bankloan` está dentro do repositório `marcionavarro/angular22`. No terminal:

1. 📥 Clone o repositório:

   ```bash
   git clone https://github.com/marcionavarro/angular22.git
   ```

2. 📂 Entre na pasta da aplicação:

   ```bash
   cd angular22/bankloan
   ```

3. 📦 Instale as dependências:

   ```bash
   npm install
   ```

4. ▶️ Inicie o servidor de desenvolvimento:

   ```bash
   npm start
   ```

5. 🌍 Acesse [http://localhost:4200](http://localhost:4200).

O servidor de desenvolvimento recarrega a aplicação quando os arquivos-fonte são alterados.

### 🧰 Comandos úteis

| Comando         | Descrição                                            |
| --------------- | ---------------------------------------------------- |
| `npm start`     | Inicia o servidor de desenvolvimento Angular         |
| `npm run build` | Gera a build de produção em `dist/`                  |
| `npm run watch` | Gera a build de desenvolvimento e observa alterações |
| `npm test`      | Executa os testes unitários com Vitest               |

Para executar somente os testes da lista de solicitações:

```bash
npx ng test --include=src/app/pages/application-list/application-list.spec.ts --watch=false
```

## 🔌 API e configuração

O serviço HTTP está em `src/app/service/master.ts` e utiliza a base de API:

```text
https://projectapi.gerasim.in/api/BankLoan
```

O projeto depende dessa API externa para cadastro, login, envio e consulta de solicitações e atualização de status. Ela não é iniciada pelo servidor Angular. Se a API estiver indisponível, essas operações poderão não funcionar.

Atualmente, a URL da API está definida diretamente no serviço; não há configuração por arquivo `.env` neste projeto. Para usar outro backend, ajuste a URL e os endpoints em `src/app/service/master.ts`.

> 🔐 Use apenas dados fictícios ou de teste. Não envie informações pessoais, credenciais ou dados bancários reais para uma API de demonstração.

## 📸 Screenshots

### 📝 Formulário de solicitação

![Home](./screenshots/home.png)
![Regisro](./screenshots/register.png)
![Login](./screenshots/login.png)
![Cadastro](./screenshots/new.png)
![List](./screenshots/list.png)

## 📁 Estrutura de diretórios

```text
bankloan/
├── public/                         # Arquivos públicos, como favicon
├── screenshots/                    # Capturas de tela da aplicação
├── src/
│   ├── app/
│   │   ├── models/                 # Interfaces e modelos de dados
│   │   ├── pages/
│   │   │   ├── application-form/   # Formulário de solicitação
│   │   │   ├── application-list/   # Lista, filtros e status
│   │   │   ├── home/               # Página inicial
│   │   │   ├── login/              # Autenticação
│   │   │   ├── navbar/             # Navegação principal
│   │   │   └── register-customer/  # Cadastro de cliente
│   │   ├── service/                # Comunicação com a API
│   │   ├── app.config.ts           # Configuração da aplicação Angular
│   │   ├── app.routes.ts           # Rotas
│   │   └── app.*                   # Componente raiz
│   ├── index.html                 # Documento HTML principal
│   ├── main.ts                    # Inicialização da aplicação
│   └── styles.css                 # Estilos globais
├── angular.json                   # Configuração do Angular CLI
├── package.json                   # Scripts e dependências
├── package-lock.json              # Versões resolvidas das dependências
└── tsconfig*.json                 # Configurações do TypeScript
```

Os arquivos `.spec.ts` ficam junto às páginas e serviços que testam.

## 📚 Recursos e links úteis

- 🏠 [Repositório no GitHub](https://github.com/marcionavarro/angular22)
- 🅰️ [Documentação do Angular](https://angular.dev/overview)
- 🧰 [Angular CLI](https://angular.dev/tools/cli)
- 📋 [Formulários Angular](https://angular.dev/guide/forms)
- 🧭 [Roteamento Angular](https://angular.dev/guide/routing)
- 🎨 [Documentação do Bootstrap](https://getbootstrap.com/docs/5.3/)
- 🔄 [Documentação do RxJS](https://rxjs.dev/)
- 🧪 [Documentação do Vitest](https://vitest.dev/)
- 🌐 [API BankLoan configurada](https://projectapi.gerasim.in/api/BankLoan)
- 📗 [Compatibilidade de versões do Angular](https://angular.dev/reference/versions)
