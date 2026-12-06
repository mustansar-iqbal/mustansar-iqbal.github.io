# mustansar-iqbal.github.io

Personal portfolio. React + TypeScript + Vite + Tailwind CSS v4 + Framer Motion.

## Develop

```bash
npm ci
npm run dev      # local dev server
npm run build    # type-check + production build into dist/
npm run preview  # serve the production build
```

## Edit content

All copy lives in `src/data/` (`profile.ts`, `projects.ts`, `experience.ts`, `research.ts`, `skills.ts`, `expertise.ts`, `education.ts`). Set `links.resume` in `profile.ts` (file in `public/`) to show a Resume button in the nav.

Content rule: no dates, years, or durations anywhere on the site.

## Deploy

Pushing to `main` runs `.github/workflows/deploy.yml`. In the repo, Settings -> Pages -> Source must be **GitHub Actions**.
