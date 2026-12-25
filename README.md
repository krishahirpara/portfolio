# Krisha Hirpara — Personal Portfolio Website

A modern, responsive personal portfolio built with **React**, **Vite**, **JavaScript**, **Tailwind CSS**, **Framer Motion**, and **Lucide React**.

## Quick Start

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Updating Placeholders & Content

All portfolio data is isolated in `src/data/` so it is easy to keep up to date:

1. **Profile Photograph**: Place your real portrait at `public/images/profile.jpg`. It will replace the monogram portrait placeholder automatically.
2. **Resume PDF**: Place your real resume PDF at `public/resume.pdf`. The Download Resume buttons in the navbar, hero, and contact sections serve it as `Krisha_Hirpara_Resume.pdf` with an in-app preview modal.
3. **Employer Name & Dates**: Edit `src/data/experience.js` to add the verified employer name and exact dates for the Shopify development role.
4. **Project Screenshots & GitHub Repo Links**: Place screenshots in `public/images/projects/` and update `image`, `repoUrl`, and `isRepoExact` in `src/data/projects.js`.
5. **Certifications**: Add verified certifications to `src/data/certifications.js`.
6. **Skills**: Move skills from `'learning'` to `'familiar'` in `src/data/skills.js` as proficiency grows.

## Contact Form & Deployment (Vercel / Netlify)

### Deploy to Vercel (Recommended)
1. Push this folder to a GitHub repository (or deploy directly with Vercel CLI: `npx vercel --prod`).
2. Import the repository at [vercel.com/new](https://vercel.com/new) — `vercel.json` is pre-configured with Vite build settings, SPA rewrites, and `/resume.pdf` headers.
3. *(Optional for live contact form)* Create a free form at [formspree.io](https://formspree.io), copy your endpoint URL, and add `VITE_FORMSPREE_ENDPOINT` under **Project Settings → Environment Variables** in Vercel, then redeploy.

### Deploy to Netlify
- Pre-configured for **Netlify** via `netlify.toml`, `public/_redirects`, and a static hidden form in `index.html` for **Netlify Forms**.
- In local development (`localhost`), the contact form intentionally avoids faking success and provides a direct email fallback.

## Portfolio Assistant ("Ask About Krisha")

The floating bottom-right assistant is a **local knowledge-based assistant** that answers strictly using verified details in `src/data/`. It does not use any exposed API keys and does not pretend to be a live AI model.
