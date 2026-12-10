# Adithya Saish — Portfolio

A personal portfolio built with React. It includes a landing page, work experience, projects, and skills, with light and dark themes.

## Getting started

### Requirements

- Node.js 18 or later
- npm

### Install and run

```bash
npm install
npm start
```

The development server runs at [http://localhost:3000](http://localhost:3000).

## Available scripts

| Command | Description |
| --- | --- |
| `npm start` | Start the development server |
| `npm test` | Run the tests in watch mode |
| `npm run build` | Create an optimized production build in `build/` |

## Pages

| Route | Content |
| --- | --- |
| `/` | Landing page with introduction, current role, education, tech stack, projects, contact links, and resume download |
| `/work` | Work experience |
| `/projects` | Project portfolio |
| `/skills` | Skills |

## Project structure

```text
src/
├── Pages/                  # Route-level page components
├── components/             # Reusable UI and page sections
├── config/siteConfig.js    # Site metadata and social links
├── context/                # Theme context
├── data/                   # Portfolio content and resume PDF
├── styles/                 # Global styles and theme variables
└── App.js                  # Routes and app shell
```

Portfolio content is stored in JSON files under `src/data/`. The downloadable resume is `src/data/Adithya_Saish_CV_2026.pdf`; replace that file or update its import in the landing page when changing the resume.

## Built with

- React and Create React App
- React Router
- Sass
- Material UI icons
- Framer Motion

To create a production build, run `npm run build`. The generated static files are placed in `build/`.
