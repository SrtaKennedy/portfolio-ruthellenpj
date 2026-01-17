# Portfolio Profissional - Ruth Ellen 🚀

Este é o meu portfolio profissional, desenvolvido para consolidar minha trajetória acadêmica e técnica. O projeto foca em uma experiência de usuário (UX) fluida, com design responsivo, modo escuro nativo e interações modernas.

## 🛠️ Tecnologias Utilizadas

- **Frontend:** HTML5, CSS3, JavaScript (ES6+).
- **Framework CSS:** [Bootstrap 5.3](https://getbootstrap.com/).
- **Bibliotecas de Animação:** - [Typed.js](https://mattboldt.github.io/typed.js/) (Efeito Typing na Home).
  - [Vanilla-tilt.js](https://micku7zu.github.io/vanilla-tilt.js/) (Efeito 3D nos cards e foto).
  - [Particles.js](https://vincentgarreau.com/particles.js/) (Fundo interativo).
- **Ícones:** [Bootstrap Icons](https://icons.getbootstrap.com/) e [DevIcons](https://devicon.dev/).

## 🌟 Funcionalidades Principais

- **Modo Escuro (Dark Mode):** Implementado via `data-theme` e CSS Variables, com persistência no `localStorage`.
- **Navegação Dinâmica:** Menu fixo com fechamento automático em dispositivos móveis e rolagem suave.
- **Interatividade 3D:** Cards de habilidades e imagem de perfil que reagem ao movimento do mouse.
- **Layout Responsivo:** Estrutura otimizada para Desktops, Tablets e Smartphones.

## 📂 Estrutura do Projeto

```text
.
├── css/
│   └── styles.css   # Estilização e variáveis de tema
├── js/
│   └── script.js    # Lógica de tema, animações e UX
├── src/
│   └── images      # Ativos de imagem e ícones
├── index.html    # Estrutura principal
└── README. md    # Documentação`

```

## ⚙️ Tratamento de Erros e Boas Práticas

Durante o desenvolvimento, apliquei os seguintes conceitos de robustez:

- **Fallback de Temas**: Caso o localStorage esteja vazio, o sistema assume o light-mode por padrão, garantindo que o site nunca carregue sem estilos.

- **Otimização de Partículas**: Configuração de densidade de partículas limitada para evitar gargalos de CPU em dispositivos móveis.

- **Imagens Resilientes**: Uso de object-fit: cover para garantir a integridade visual da foto de perfil e banners de projetos, independente da proporção da imagem original.

- **Acessibilidade**: Uso de tags semânticas (header, section, nav, footer) para melhor leitura por leitores de tela e SEO.


## 🚀 Como Executar o Projeto

1. Clone o repositório:

````bash

git clone [https://github.com/seu-usuario/seu-repositorio.git](https://github.com/seu-usuario/seu-repositorio.git)

````

2. Navegue até a pasta do projeto.

3. Abra o arquivo index.html em qualquer navegador ou utilize a extensão Live Server do VS Code.

<br>

<h2 align="center">📄 Licença</h2>

<p align="center">Este projeto é de Código Aberto sob a licença MIT. Sinta-se à vontade para usar, estudar e modificar.</p>

![App Screenshot](https://github.com/user-attachments/assets/3d79bdf0-c617-499b-81b2-f2ab1b40a3b6)

