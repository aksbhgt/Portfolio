# Akash Bhagat — Personal Portfolio

A responsive personal portfolio showcasing my work, skills, education, and ongoing development as a BCA student.

🌐 **Live Portfolio:** [aksbhgt.github.io/Portfolio](https://aksbhgt.github.io/Portfolio/)

## Features

- Responsive single-page portfolio with smooth scrolling and reveal animations
- About, education, certification, skills, services, projects, and contact sections
- Accessible certificate and project image previews
- Contact form powered by Web3Forms
- React components and TypeScript, built with Vite

## Tech Stack

- React and TypeScript
- Vite
- CSS
- Web3Forms
- GitHub Pages (deployed through GitHub Actions)

## Project Structure

```text
Portfolio/
├── assets/                 # Portfolio images
├── src/
│   ├── App.tsx             # Page sections and interactive behavior
│   └── main.tsx            # React entry point
├── .github/workflows/
│   └── deploy.yml          # GitHub Pages build and deployment
├── index.html              # Vite HTML entry point and page metadata
├── styles.css              # Responsive site styles
├── tsconfig.json
├── vite.config.ts
└── package.json
```

## Run Locally

Install dependencies and start the Vite development server:

```bash
npm ci
npm run dev
```

Type-check and create the production build:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

## Deployment

Pushes to `main` run the workflow in `.github/workflows/deploy.yml`. It type-checks and builds the site, then deploys the `dist/` output to GitHub Pages. The Vite base path is configured for the repository URL, `https://aksbhgt.github.io/Portfolio/`.

## Connect

- **GitHub:** [github.com/aksbhgt](https://github.com/aksbhgt)
- **Email:** [aksbhgt@gmail.com](mailto:aksbhgt@gmail.com)

Built and maintained by **Akash Bhagat**.
