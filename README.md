# Around The U.S.
> **Projetos 8 ao 12** do bootcamp de Desenvolvedor Web da **TripleTen.**

![HTML5](https://img.shields.io/badge/html5-%23E34F26.svg?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/css3-%231572B6.svg?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/javascript-%23F7DF1E.svg?style=for-the-badge&logo=javascript&logoColor=black)
![Git](https://img.shields.io/badge/git-%23F05033.svg?style=for-the-badge&logo=git&logoColor=white)
---

### 📌 Sobre o Projeto

O **Around The U.S.** é uma aplicação web interativa e responsiva voltada para o compartilhamento de fotos de viagens e locais favoritos.

Ao longo dos sprints, o projeto evoluiu de uma página estática para uma aplicação completa: manipulação dinâmica do DOM, validação de formulários, arquitetura orientada a objetos e, no Sprint 12, **integração com um servidor real através de requisições assíncronas (API REST)**.

## 🚀 Aprendizados

### 📸 Cartões e Manipulação do DOM (Projeto 8)
- **Renderização Dinâmica:** Os cartões são gerados dinamicamente a partir de um array de dados e de um elemento `<template>` HTML.
- **Adição de Novos Locais:** Formulário interativo para inserção de novos cartões personalizados.
- **Interatividade:** Botões de curtir em formato de coração com alternância de estado e botão de lixeira para remoção de cartões.
- **Zoom de Imagens:** Visualização ampliada de qualquer imagem em um pop-up dedicado ao clicar sobre ela.

---

### 🛡️ Validação de Formulários & UX (Projeto 9)
- **Validação de Formulário em Tempo Real:**
  - **Editar Perfil:** OBRIGATÓRIO — Nome (2 a 40 caracteres) e Sobre Mim (2 a 200 caracteres).
  - **Novo Local:** OBRIGATÓRIO — Título (2 a 30 caracteres) e Link da Imagem (formato URL válido via `type="url"`).
- **Mensagens de Erro Personalizadas:** Mensagens do navegador estilizadas com classes dedicadas (`.popup__error_visible`, `.popup__input_type_error`) abaixo de cada campo.
- **Gerenciamento do Botão de Envio:** O botão "Salvar" ou "Criar" permanece desativado (`.popup__button_disabled`) enquanto os campos contiverem dados inválidos.
- **Acessibilidade & UX no Fechamento de Modais:**
  - Fechamento ao clicar na sobreposição (*overlay*).
  - Fechamento ao pressionar a tecla **`Esc`**.

---

### 🗂️ Refatoração e Modularização (Projeto 10)

- #### Programação Orientada a Objetos:
  - Classe `Card`: Responsável por criar os elementos dos cartões, gerenciar sua estrutura HTML e manipular eventos (curtir, deletar e expandir imagem).
  - Classe `FormValidator`: Responsável por gerenciar a validação dinâmica dos campos, controlar o estado do botão Submit e exibir mensagens de erro.

- #### Arquitetura de Módulos (ES6 Modules):
  - `Card.js`: Exportação da classe `Card`.
  - `FormValidator.js`: Exportação da classe `FormValidator`.
  - `index.js`: Ponto de entrada da aplicação, onde os módulos são importados e as instâncias são inicializadas.

---

### 🏗️ Refatoração Avançada e Arquitetura OOP (Projeto 11)

Nesta etapa, o projeto passou por uma profunda refatoração estrutural utilizando **Programação Orientada a Objetos (OOP)** e o princípio de **responsabilidade única**:

- #### Classe `Section`:
  - Responsável por renderizar uma lista de elementos no DOM.
  - Recebe um array de dados (`items`), uma função de callback (`renderer`) e o seletor CSS do contêiner.
  - Possui o método público `addItem()` para adicionar novos elementos ao contêiner.

- #### Classe `Popup`:
  - Gerencia o comportamento genérico de abertura e fechamento de todos os modais.
  - Implementa `_handleEscClose()` para fechar o pop-up com a tecla **`Esc`**.
  - Possui `setEventListeners()` para o fechamento pelo ícone de fechar e pela área sombreada (*overlay*).

- #### Classe `PopupWithImage` (herda de `Popup`):
  - Especializada no pop-up de zoom de imagens.
  - Sobrescreve `open()` para injetar dinamicamente o `src`, o texto alternativo e a legenda.

- #### Classe `PopupWithForm` (herda de `Popup`):
  - Gerencia os modais de formulário.
  - Possui `_getInputValues()` para coletar os dados dos campos.
  - Intercepta o evento `submit` e estende `close()` para limpar o formulário ao fechar.

- #### Classe `UserInfo`:
  - Gerencia e exibe as informações do perfil do usuário.
  - `getUserInfo()` resgata os dados atuais da página e `setUserInfo()` atualiza a interface.

---

### 🌐 JavaScript Assíncrono e Integração com API (Projeto 12)

Neste sprint, o site foi conectado ao servidor do projeto **"EUA Afora"**. Os dados de perfil e os cartões deixaram de ser estáticos e passaram a ser **carregados, criados, atualizados e excluídos no servidor**, com autenticação via token enviado no cabeçalho `authorization`.

- #### Classe `Api`:
  - Concentra **todas as requisições** ao servidor em métodos de uma única classe, configurada com `baseUrl` e `headers` pelo construtor.
  - Método privado `_serverResponse()` verifica `res.ok` e rejeita a promessa com o status do erro quando o servidor responde com falha.
  - Métodos disponíveis:

    | Método | Requisição | Descrição |
    |---|---|---|
    | `getUserInfo()` | `GET /users/me` | Carrega nome, sobre e avatar do usuário |
    | `setUserInfo()` | `PATCH /users/me` | Salva as alterações do perfil |
    | `setUserAvatar()` | `PATCH /users/me/avatar` | Atualiza a foto de perfil |
    | `getCards()` | `GET /cards` | Carrega os cartões iniciais |
    | `addCard()` | `POST /cards` | Cria um novo cartão |
    | `removeCard()` | `DELETE /cards/:cardId` | Exclui um cartão |
    | `likeToggle()` | `PUT` / `DELETE /cards/:cardId/likes` | Adiciona ou remove a curtida |

- #### Classe `PopupWithConfirmation` (herda de `Popup`):
  - Pop-up de confirmação ("Tem certeza?") aberto ao clicar na lixeira.
  - O cartão só é excluído se o usuário clicar em **"Sim"**.
  - O método `handleSubmit()` recebe dinamicamente a ação a executar, e `renderLoading()` altera o texto do botão enquanto a requisição está em andamento ("Excluindo...").

- #### Evolução da Classe `Card`:
  - Passou a receber os dados do servidor (`_id`, `isLiked`, `owner`) e o `userId` do usuário logado.
  - **O ícone de lixeira só aparece nos cartões criados pelo próprio usuário.**
  - Novos métodos: `getId()`, `getLiked()`, `setLiked()` e `removeCard()`.
  - O coração muda de cor conforme o estado `isLiked` retornado pelo servidor.

- #### Funcionalidades implementadas:
  - **Perfil carregado do servidor:** nome, descrição e avatar exibidos a partir da API.
  - **Cartões carregados do servidor:** renderizados com a classe `Section`.
  - **Edição de perfil:** dados salvos no servidor via `PATCH`.
  - **Novo cartão:** criado no servidor via `POST` e exibido na página.
  - **Curtir / descurtir:** sincronizado com o servidor via `PUT` e `DELETE`.
  - **Exclusão de cartão:** com confirmação prévia via pop-up.
  - **Atualização do avatar:** pop-up com formulário e ícone de edição exibido ao passar o mouse sobre a foto de perfil.

- #### Tratamento de Erros:
  - Toda requisição é tratada com `.then()` e `.catch()`.
  - Erros do servidor e falhas de conexão são registrados no console.

- #### Conceitos de JavaScript Assíncrono:
  - **Promises** e encadeamento com `.then()`, `.catch()` e `.finally()`.
  - **`fetch()`** com métodos HTTP `GET`, `POST`, `PUT`, `PATCH` e `DELETE`.
  - Envio de cabeçalhos (`authorization` e `Content-Type`) e corpo em JSON (`JSON.stringify`).
  - Verificação de respostas com `res.ok` e uso do painel **Rede** do DevTools para depuração.

## 🛠️ Tecnologias e Conceitos Utilizados

- **HTML5**:
  - Marcação semântica e estruturada.
  - Elementos nativos como `<template>`.
  - Atributos de validação (`required`, `minlength`, `maxlength`, `type="url"`, `novalidate`).

- **CSS3**:
  - Layouts responsivos com **Flexbox** e **Grid Layout**.
  - Posicionamento avançado (relativo, absoluto e fixo) para modais, *overlays* e mensagens de erro.
  - Estilização de estados interativos e desativados (`:disabled`, `:hover`, etc.).

- **JavaScript (ES6+) & Programação Orientada a Objetos (OOP)**:
  - **Classes e Instanciação**: `Card`, `FormValidator`, `Section`, `Popup`, `UserInfo` e `Api`.
  - **Herança**: `PopupWithImage`, `PopupWithForm` e `PopupWithConfirmation` estendendo `Popup`.
  - **Encapsulamento**: métodos públicos e privados, com responsabilidades bem separadas.
  - **Módulos ES6**: arquitetura modular com `import` e `export`.
  - **Manipulação Dinâmica do DOM**: criação, renderização, adição e exclusão de elementos.
  - **Gerenciamento de Eventos**: `click`, `submit`, `input` e `keydown`.
  - **Assincronicidade**: Promises, `fetch` e consumo de API REST.

- **Metodologia BEM (Block, Element, Modifier)**:
  - Arquitetura CSS limpa, escalável e organizada na pasta `blocks/`.

- **Ferramentas de Desenvolvimento & Versionamento**:
  - **Git & GitHub**: controle de versão, commits estruturados por etapas e deploy via GitHub Pages.

## 📁 Estrutura de Pastas

```text
├── blocks/                         # Estilos CSS organizados por blocos (BEM)
├── components/                     # Classes e módulos da aplicação
│   ├── Api.js
│   ├── Card.js
│   ├── FormValidator.js
│   ├── Popup.js
│   ├── PopupWithConfirmation.js
│   ├── PopupWithForm.js
│   ├── PopupWithImage.js
│   ├── Section.js
│   └── UserInfo.js
├── images/                         # Imagens, ícones e placeholders
├── pages/                          # Ponto de entrada (index.js) e estilos (index.css)
├── index.html                      # Estrutura HTML principal
└── README.md                       # Documentação do projeto
```

## 🌐 Link de Acesso

Você pode acessar a aplicação em funcionamento através do GitHub Pages:
🔗 [Visualizar o Projeto Online (GitHub Pages)](https://naomimoon6.github.io/web_project_around_pt/)

---