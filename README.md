# Around The U.S. 
> **Projetos 8, 9, 10 e 11** do bootcamp de Desenvolvedor Web da **TripleTen**

![HTML5](https://img.shields.io/badge/html5-%23E34F26.svg?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/css3-%231572B6.svg?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/javascript-%23F7DF1E.svg?style=for-the-badge&logo=javascript&logoColor=black)
![Git](https://img.shields.io/badge/git-%23F05033.svg?style=for-the-badge&logo=git&logoColor=white)
---

### 📌 Sobre o Projeto

O **Around The U.S.** é uma aplicação web interativa e responsiva voltada para o compartilhamento de fotos de viagens e locais favoritos. 

Nas etapas 8 e 9 do desenvolvimento, a aplicação ganhou vida interativa completa com **JavaScript (ES6+)**. Além da manipulação dinâmica do DOM (renderização, adição, exclusão de cartões e zoom de imagens), o projeto agora conta com **validação nativa de formulários em tempo real** e **melhorias de acessibilidade e experiência do usuário (UX)** no fechamento de pop-ups.

## 🚀 Funcionalidades

### 📸 Cartões e Manipulação do DOM (Projeto 8)
- **Renderização Dinâmica:** Os cartões são gerados dinamicamente a partir de um array de dados inicial e de um elemento `<template>` HTML.
- **Adição de Novos Locais:** Formulário interativo para inserção de novos cartões personalizados que aparecem no início da página.
- **Interatividade:** Botões de curtir em formato de coração com alternância de estado e botão de lixeira para remoção direta do DOM.
- **Zoom de Imagens:** Visualização ampliada de qualquer imagem em um pop-up dedicado ao clicar sobre ela.

---

### 🛡️ Validação de Formulários & UX (Projeto 9)
- **Validação de Formulário em Tempo Real:** 
  - **Editar Perfil:** OBRIGATÓRIO — Nome (2 a 40 caracteres) e Sobre Mim (2 a 200 caracteres).
  - **Novo Local:** OBRIGATÓRIO — Título (2 a 30 caracteres) e Link da Imagem (formato URL válido via `type="url"`).
- **Mensagens de Erro Personalizadas:** Mensagens do navegador estilizadas com classes dedicadas (`.popup__error_visible`, `.popup__input_type_error`) abaixo de cada campo.
- **Gerenciamento do Botão de Envio:** O botão "Salvar" ou "Criar" permanece desativado (`.popup__button_disabled`) enquanto os campos contiverem dados inválidos.
- **Acessibilidade & UX no Fechamento de Modais:**
  - Fechamento ao clicar na sobreposição (*overlay* / área externa ao modal).
  - Fechamento ao pressionar a tecla **`Esc`**.

---

### 🗂️ Refatoração e Modularização (Projeto 10)

- #### Programação Orientada a Objeto:

  - Classe ```Card```: Responsável por criar os elementos dos cartões, gerenciar sua estrutura HTML e manipular eventos (curtir, deletar e expandir imagem).
  - Classe ```FormValidator:``` Responsável por gerenciar a validação dinâmica dos campos dos formulários, controlar o estado do botão Submit e exibir mensagens de erro.

- #### Arquitetura de Módulos (ES6 Modules):
  - ```Card.js```: Contém a exportação da classe Card.
  - ```FormValidator.js```: Contém a exportação da classe FormValidator.
  - ```utils.js```: Armazena funções utilitárias para abertura, fechamento e manipuladores das janelas modais.
  - ```index.js```: Ponto de entrada da aplicação, onde os módulos são importados e as instâncias das classes são inicializadas.

---

### 🏗️ Refatoração Avançada e Arquitetura OOP (Projeto 11)

Nesta etapa, o projeto passou por uma profunda refatoração estrutural utilizando **Programação Orientada a Objetos (OOP)** e o princípio de **responsabilidade única**, organizando o código em classes independentes e reutilizáveis:

- #### Classe `Section`:
  - Responsável por renderizar uma lista de elementos no DOM.
  - Recebe um array de dados (`items`) e uma função de callback (`renderer`) no construtor, além do seletor CSS do contêiner onde os elementos serão inseridos.
  - Possui o método público `addItem()` para adicionar novos elementos DOM diretamente ao contêiner.

- #### Classe `Popup`:
  - Gerencia o comportamento genérico de abertura e fechamento de todas as janelas modais da aplicação.
  - Implementa o método privado `_handleEscClose()` para fechar o pop-up ao pressionar a tecla **`Esc`**.
  - Possui o método público `setEventListeners()` para gerenciar o fechamento através do ícone de clique e da área sombreada (*overlay*).

- #### Classe `PopupWithImage` (Herança de `Popup`):
  - Especializada no pop-up de zoom de imagens.
  - Sobrescreve o método `open()` herdado para injetar dinamicamente o link da imagem (`src`), o texto alternativo e a legenda correspondente no modal.

- #### Classe `PopupWithForm` (Herança de `Popup`):
  - Gerencia os modais de formulário (Editar Perfil e Novo Local).
  - Possui o método privado `_getInputValues()` para coletar os dados de todos os campos de entrada.
  - Modifica o método `setEventListeners()` para interceptar o evento de `submit` do formulário e estende o método `close()` para redefinir/limpar o formulário automaticamente ao fechá-lo.

- #### Classe `UserInfo`:
  - Responsável por gerenciar e exibir as informações do perfil do usuário na interface.
  - Contém o método `getUserInfo()` para resgatar os dados atuais da página e exibi-los no formulário, e o método `setUserInfo()` para atualizar a interface com as novas alterações salvas.

- #### Integração e Evolução da Classe `Card`:
  - A classe `Card` foi conectada aos pop-ups recebendo a função `handleCardClick()` em seu construtor, permitindo acionar a abertura do pop-up de imagem de forma modularizada.

## 🛠️ Tecnologias e Conceitos Utilizados

- **HTML5**:
  - Marcação semântica e estruturada.
  - Uso de elementos nativos como `<template>`.
  - Atributos avançados de validação (`required`, `minlength`, `maxlength`, `type="url"`, `novalidate`).

- **CSS3**:
  - Layouts responsivos com **Flexbox** e **Grid Layout**.
  - Posicionamento avançado (relativo, absoluto e fixo) para modais, sobreposições (*overlays*) e mensagens de erro.
  - Estilização de estados interativos e desativados (`:disabled`, `:hover`, etc.).

- **JavaScript (ES6+) & Programação Orientada a Objetos (OOP)**:
  - **Classes e Instanciação**: Organização da lógica em classes independentes (`Card`, `FormValidator`, `Section`, `Popup`, `UserInfo`).
  - **Pilares de OOP**: 
    - **Herança**: Criação de classes especializadas (`PopupWithImage` e `PopupWithForm`) estendendo uma classe base (`Popup`).
    - **Encapsulamento**: Separação clara de responsabilidades, métodos públicos e privados (como o controle de eventos e manipulação do DOM internos).
  - **Módulos ES6**: Arquitetura modular utilizando `import` e `export` para separar responsabilidades entre arquivos (`Card.js`, `FormValidator.js`, `Popup.js`, etc.).
  - **Manipulação Dinâmica do DOM**: Criação, renderização, adição, exclusão de elementos e controle interativo de cartões.
  - **Gerenciamento de Eventos**: Escutadores avançados (`addEventListener`) para cliques, envio de formulários (`submit`), digitação (`input`) e eventos de teclado (`keydown` para a tecla `Esc`).
  - **Validação Nativa de Formulários**: Verificação de inputs em tempo real, exibição de mensagens de erro customizadas e controle dinâmico do estado do botão de envio.

- **Metodologia BEM (Block, Element, Modifier)**:
  - Arquitetura CSS limpa, escalável e organizada na pasta `blocks/`.

- **Ferramentas de Desenvolvimento & Versionamento**:
  - **Git & GitHub**: Controle de versão, histórico de commits estruturados por etapas do projeto e deploy contínuo via GitHub Pages.


## 📁 Estrutura de Pastas

```text
├── blocks/          # Estilos CSS organizados por blocos (Metodologia BEM)
├── images/          # Imagens, ícones e placeholders do projeto
├── scripts/         # Arquivos JavaScript (index.js)
├── index.html       # Arquivo principal da estrutura HTML
└── README.md        # Documentação do projeto

```

## 🌐 Link de Acesso

Você pode acessar a aplicação em funcionamento através do link do GitHub Pages:
🔗 [Visualizar o Projeto Online (GitHub Pages)](https://naomimoon6.github.io/web_project_around_pt/)

---
