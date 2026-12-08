# Sudeesh Kumar — Portfolio

Personal developer portfolio built with **Next.js**, **React**, **TypeScript**, **GSAP**, and **Lenis**.

## Tech Stack

- **Framework:** Next.js 16 (App Router) & React 19
- **Language:** TypeScript
- **Animations & Smooth Scroll:** GSAP (`ScrollTrigger`) & Lenis
- **Icons:** Lucide React
- **Contact Form:** Web3Forms

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment variables

Create a `.env.local` file in the project root (ignored by Git) and add your Web3Forms access key:

```env
NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY=your_web3forms_access_key
```

### 3. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available Scripts

| Script                 | Description                             |
| ---------------------- | --------------------------------------- |
| `npm run dev`          | Start the Next.js development server    |
| `npm run build`        | Build the production app into `.next`   |
| `npm run start`        | Start the production Next.js server     |
| `npm run lint`         | Run ESLint across the codebase          |
| `npm run format`       | Format files locally using Prettier     |
| `npm run format:check` | Check formatting locally using Prettier |

> **Note on Formatting:** Prettier is configured for local use only—`.prettierrc`, `.prettierignore`, and `.vscode/settings.json` are excluded in `.gitignore`. On a fresh clone, install Prettier locally without modifying `package.json` using `npm install --no-save prettier`.

## Deployment (Vercel)

This repository includes a `vercel.json` configured for Next.js:

- `framework`: `nextjs`
- `buildCommand`: `npm run build`
- `outputDirectory`: `.next`

Before deploying, add `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` in **Vercel Dashboard → Project Settings → Environment Variables** so the contact form works in production.
