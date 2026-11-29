# Signal QA

## Scope

The local production build covers the homepage, all seven case studies, the résumé, sitemap, robots file, share images and branded 404. The work lives on `redesign/signal`.

## Lighthouse

Chrome, local production server. Lighthouse mobile uses simulated mobile throttling.

| Page | Profile | Performance | Accessibility | Best practices | SEO | LCP | CLS | Evidence |
|---|---|---:|---:|---:|---:|---:|---:|---|
| Home | Mobile | 99 | 100 | 100 | 100 | 1.12 s | 0.0024 | [Report](screens/signal-final/lighthouse/home-mobile.html) |
| Home | Desktop | 100 | 100 | 100 | 100 | 0.34 s | 0.0021 | [Report](screens/signal-final/lighthouse/home-desktop.html) |
| PawMatch | Mobile | 98 | 100 | 100 | 100 | 2.33 s | 0.0003 | [Report](screens/signal-final/lighthouse/pawmatch-mobile.html) |
| PawMatch | Desktop | 100 | 100 | 100 | 100 | 0.67 s | 0.0001 | [Report](screens/signal-final/lighthouse/pawmatch-desktop.html) |

## Browser coverage

Playwright captured each homepage section and all seven case studies in normal and reduced-motion modes at 1440, 1024 and 390 px. The [screenshot folders](screens/signal-final/) include the first viewport for each configuration and keyboard and touch reaction-test results. The final pass covered 48 page and viewport combinations with zero console errors, horizontal page overflow, or failed visible images.

The seven case pages, résumé, sitemap, robots and tested share image endpoints returned HTTP 200. The branded missing route returned 404. The PawMatch demo and GitHub links returned HTTP 200. Tested navigation from the desktop preview into PawMatch using native View Transitions and from PawMatch to Tangent using the GSAP fallback.

Keyboard checks covered skip navigation, repeated command-menu use, the motion toggle, Tangent capture, exclusive timeline rows, clipboard copy and opening a case study. The choice reaction task was completed with arrow keys and on an emulated touch viewport. Eight successful trials generated the mean, variability and scatter plot. A forced two-core profile used the static name. Konami arcade mode, the scroll-driven paper theme and dragging the Dogathon gallery also passed.

During pointer and tap interaction, headless Chrome on Intel UHD Graphics submitted approximately 240 particle draws per second at 16,000 points and 240 at 5,000 points. These figures count GPU draw submissions in the test browser. Display FPS on a physical phone or another laptop remains unmeasured.

## Claims and research

The homepage, new case studies and timeline use the brief’s facts sheet. Existing MDX preserves the original project write-ups, which include details beyond the brief such as the Trailmap sheet count, LOOPHOLE recipe count and the DART team size. Tangent’s source distinguishes 150 release downloads from 51 installer downloads as of October 2026. The homepage uses the brief’s 100+ download figure.

Research remains under review. The pages identify the app, Kriish’s engineering and co-authorship, and how the app was used. The dataset prep metric describes the data engineering work. The abstract title, author list, participant counts and clinical findings stay out of the site. The reaction demo reports in-session visitor timing only.

The strip uses the three supplied Dogathon photos. The three originals are retained in the workspace. The site serves the processed AVIF/WebP copies and uses actual PawMatch screenshots in the case study.

## Questions for Kriish

1. What date should the availability chip say?
2. Is graduation May 2027 as on the updated résumé or December 2026 as on the previous site?
3. Should the education section show the résumé’s 3.82 GPA?
4. Which parts of PawMatch did you personally build or design?
5. Can you confirm the attendee-company line about Google, Anthropic and YC startups?
6. Should Tangent’s proof claim refer to release downloads or installer downloads?
