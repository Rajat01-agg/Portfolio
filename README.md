# Rajat Aggarwal Portfolio

A modern, responsive developer portfolio built with React, Vite, and Tailwind CSS.

This project showcases skills, experience, achievements, and featured projects with a polished UI, smooth animations, and detailed project modals.

## Features

- Responsive single-page portfolio layout
- Animated background and section transitions (Framer Motion)
- Project cards with detailed modal view
- Structured portfolio content managed from a single data source
- Resume download button
- Contact section with quick connect flow
- Clean dark theme with custom branding

## Tech Stack

- React 19
- Vite 8
- Tailwind CSS 4 (via `@tailwindcss/vite`)
- Framer Motion
- Lucide React
- React Icons
- Oxlint

## Project Structure

```text
portfolio/
├─ public/
│  ├─ projects/              # Project images
│  ├─ hero_avatar.png
│  └─ resume.pdf
├─ src/
│  ├─ components/            # Reusable UI sections/components
│  ├─ data/
│  │  └─ portfolioData.js    # Main content source
│  ├─ App.jsx
│  ├─ index.css
│  └─ main.jsx
├─ index.html
├─ package.json
└─ vite.config.js
```

## Getting Started

### 1) Prerequisites

- Node.js 18+ (recommended: latest LTS)
- npm 9+

### 2) Install dependencies

```bash
npm install
```

### 3) Start development server

```bash
npm run dev
```

Vite will print a local URL (usually `http://localhost:5173`).

## Available Scripts

- `npm run dev` - Start local development server
- `npm run build` - Build production assets
- `npm run preview` - Preview production build locally
- `npm run lint` - Run Oxlint

## Content Customization

Most portfolio content is managed in:

- `src/data/portfolioData.js`

Update this file to edit:

- Personal info and social links
- Skills and categories
- Experience
- Projects (including GitHub/live links)
- Achievements

### Assets

- Put project thumbnails in `public/projects/`
- Keep resume at `public/resume.pdf` (used by navbar download button)
- Update hero/profile image in `public/hero_avatar.png` if needed

## Styling and Theme

- Tailwind is configured through `src/index.css`
- Theme tokens are defined in `@theme` (for example primary color and font)
- Main layout and sections are component-based under `src/components/`

## Build for Production

```bash
npm run build
```

This generates optimized output in `dist/`.

To test the build locally:

```bash
npm run preview
```

## Deployment

This app is Vite-based and can be deployed on platforms like:

- Vercel
- Netlify
- GitHub Pages (with Vite base-path configuration if needed)

Typical deployment flow:

1. Push code to your Git repository.
2. Connect the repository to your hosting provider.
3. Set build command to `npm run build`.
4. Set output directory to `dist`.

## Notes

- If you rename or move assets in `public/`, update their paths in portfolio data/components.
- If resume download stops working, verify `public/resume.pdf` exists.

## Author

Rajat Aggarwal

- GitHub: https://github.com/Rajat01-agg
- LinkedIn: https://linkedin.com/in/aggarwal-rajat-
- Email: rajataggarwal20820@gmail.com
