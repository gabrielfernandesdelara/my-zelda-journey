<div align="center">

<h1>My Zelda Journey</h1>

<p>Site de fã sobre a minha jornada na franquia The Legend of Zelda.<br/>
Projeto de estudo de Next.js, React e Tailwind CSS.</p>

<p>
  <a href="https://github.com/gabrielfernandesdelara/my-zelda-journey/issues/new">Reportar um bug</a>
  ·
  <a href="https://github.com/gabrielfernandesdelara/my-zelda-journey/issues/new">Sugerir uma funcionalidade</a>
</p>

<p>
  <img src="https://img.shields.io/badge/status-em%20desenvolvimento-yellow?style=for-the-badge" alt="Status: em desenvolvimento" />
  <img src="https://img.shields.io/github/last-commit/gabrielfernandesdelara/my-zelda-journey?style=for-the-badge&label=%C3%BAltimo%20commit" alt="Último commit" />
</p>

</div>

> **Aviso:** projeto de fã, sem fins lucrativos e sem ligação com a Nintendo. As imagens dos jogos não são minhas. Veja o [aviso legal](#aviso-legal).

---

<details>
  <summary><strong>Sumário</strong></summary>

- [Sobre o projeto](#sobre-o-projeto)
- [Funcionalidades](#funcionalidades)
- [Tecnologias](#tecnologias)
- [Como rodar localmente](#como-rodar-localmente)
- [Estrutura de pastas](#estrutura-de-pastas)
- [Roadmap](#roadmap)
- [Aviso legal](#aviso-legal)
- [Autor](#autor)

</details>

## Sobre o projeto

<!-- Salve um print em docs/screenshot.png e descomente:
<div align="center">
  <img src="docs/screenshot.png" alt="Página inicial do My Zelda Journey" width="80%" />
  <p><sub><em>Página inicial. O layout pode sofrer alterações.</em></sub></p>
</div>
-->

O My Zelda Journey reúne os jogos de Zelda que fazem parte da minha história, com as horas que joguei e o que achei de cada um. Cada jogo ocupa a tela inteira, com cenário, personagem e informações.

O projeto também é a forma que escolhi para aprender React na prática, construindo o site em etapas. Por enquanto, os dados dos jogos ficam no próprio código da página.

## Funcionalidades

- **2 jogos** na página inicial, cada um ocupando a altura da tela
- Nome, comentário e horas jogadas de cada jogo
- Cenário de fundo escurecido, com vinheta, e personagem em destaque
- Jogos sem imagem continuam aparecendo, só com as informações

## Tecnologias

<p>
  <img src="https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=nextdotjs&logoColor=white" alt="Next.js" />
  <img src="https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React" />
  <img src="https://img.shields.io/badge/Tailwind%20CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript" />
</p>

| Tecnologia | Uso |
|---|---|
| Next.js 16 | Rotas, servidor de desenvolvimento e otimização de imagens |
| React 19 | Componentes e props que montam a tela de cada jogo |
| Tailwind CSS 4 | Layout e aparência |
| ESLint | Verificação do código |

## Como rodar localmente

Pré-requisito: [Node.js](https://nodejs.org) 20.9 ou mais recente.

```bash
# 1. Clone o repositório
git clone https://github.com/gabrielfernandesdelara/my-zelda-journey.git

# 2. Entre na pasta
cd my-zelda-journey

# 3. Instale as dependências
npm install

# 4. Inicie o servidor de desenvolvimento
npm run dev
```

Depois, abra [http://localhost:3000](http://localhost:3000).

## Estrutura de pastas

```
my-zelda-journey/
├── public/
│   └── games/            # Imagens dos jogos
├── src/
│   ├── app/
│   │   ├── globals.css   # Estilos globais e Tailwind
│   │   ├── layout.js     # Estrutura em volta das páginas
│   │   └── page.js       # Página inicial, com os jogos
│   └── components/
│       └── GameScreen.js # Tela de um jogo
├── next.config.mjs       # Configuração do Next.js
└── package.json          # Scripts e dependências
```

## Roadmap

- [x] Componente da tela de um jogo, com dados por props
- [x] Cenário de fundo, vinheta e personagem
- [ ] Nota e indicação de jogo zerado
- [ ] Adaptação para celular
- [ ] Topo com perfil e números, barra fixa e filtros
- [ ] Transição e encaixe ao rolar entre os jogos
- [ ] Todos os jogos, com uma página para cada um
- [ ] Banco de dados e formulário para editar os registros

## Aviso legal

Este é um projeto pessoal de fã, feito para estudo e **sem fins lucrativos**: não ganho dinheiro com este site. Ele **não possui afiliação** com a Nintendo, nem é aprovado ou patrocinado por ela.

**As imagens dos jogos não são minhas.** The Legend of Zelda, seus personagens, nomes e imagens pertencem à Nintendo e aos seus respectivos donos, e não reivindico nenhum direito sobre eles.

Se você é titular de algum direito e quer a remoção de algum conteúdo, [abra uma issue](https://github.com/gabrielfernandesdelara/my-zelda-journey/issues/new) e eu removo.

## Autor

<p>
  Desenvolvido por <strong>Gabriel Fernandes de Lara</strong>
</p>

<p>
  <a href="https://www.linkedin.com/in/gabrielfernandesdelara/"><img src="https://img.shields.io/badge/LinkedIn-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white" alt="LinkedIn" /></a>
  <a href="https://github.com/gabrielfernandesdelara"><img src="https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white" alt="GitHub" /></a>
</p>
