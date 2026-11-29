# Signal

Kriish Tiwari’s portfolio. Signal runs on Next.js App Router with TypeScript.

## Local preview

Use Node 22.22 or newer.

```sh
npm ci
npm run dev
npm run check
npm run build
npm run preview
```

| Path | Contents |
|---|---|
| `content/site.ts` | Homepage copy, proof metrics, project index, links and the research status flag |
| `src/content/work/` | MDX case studies and archive entries |
| `src/app/` | Routes, layout, metadata and design tokens |
| `components/` | Particle field, project preview, reaction test and other interactions |
| `public/media/` | Dogathon photography, PawMatch captures and Tangent demos |
| `public/resume.pdf` | Résumé download |
| `docs/signal-qa.md` | Review evidence and outstanding fact checks |

Change `research.status` in `content/site.ts` when the submission status changes. Abstract content requires authorisation from the PI before publication.
