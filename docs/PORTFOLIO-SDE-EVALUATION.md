# Portfolio Engineering Walkthrough and SDE Evaluation

## Executive summary

This is a static-first personal portfolio built with Next.js App Router, React, and TypeScript. The home page and project case studies are generated at build time from local TypeScript data. There is no application database or custom API server. The contact form is the main external runtime dependency: it sends submissions from the browser to Formspree.

The site builds cleanly, the current dependency audit reports zero vulnerabilities, and basic HTTP security headers are configured. A short local production benchmark passed all requests, but loopback measurements are not a production availability or capacity guarantee.

## How routing works

Next.js maps folders and special files under `src/app` to URL routes:

| File | Route | Purpose |
| --- | --- | --- |
| `src/app/layout.tsx` | Shared layout | Sets metadata, theme provider, navigation, command palette, and portfolio assistant around every route. |
| `src/app/page.tsx` | `/` | Composes the hero, skills, experience, projects, education, timeline, achievements, contact form, and footer. |
| `src/app/project/[id]/page.tsx` | `/project/<id>` | Renders a project case study selected by its URL segment. |
| `src/app/not-found.tsx` | 404 | Displays the not-found page for unknown routes. |

### Project route lifecycle

1. Project content lives in `src/data/projects.ts`, keyed by stable IDs such as `mindmate`, `coinvision`, and `oil-spill`.
2. `generateStaticParams()` returns those IDs to Next.js at build time.
3. Next.js pre-renders a page for each listed project, so a visitor does not need a database lookup to read a case study.
4. The route awaits the dynamic `params`, looks up the ID in `projectsData`, and calls `notFound()` if it is not present.
5. Internal `Link` components navigate between the home page and case studies; the previous/next links are derived from the project data keys.

This is the App Router's file-system routing model. `layout.tsx` is shared UI; `page.tsx` files own route content. Pages are Server Components by default. Client Components are used where browser state or events are required, such as the theme switcher, command palette, animated hero, and contact form.

### Interview-ready explanation

> “The home page is `src/app/page.tsx`. Project details use the dynamic App Router route `src/app/project/[id]/page.tsx`. At build time, `generateStaticParams` enumerates the project IDs from a shared TypeScript data map, and Next.js statically generates those case-study pages. At request time, the page reads the URL ID, selects the matching project data, or renders the 404 page if there is no match. Shared navigation and providers live in the root layout.”

## Data and request flows

### Project pages

Project copy, metrics, links, architecture descriptions, and technology stacks are local data. The architecture diagram, metrics, and case-study sections render from that same project object, reducing duplicated project content.

Each case study now includes a scope-and-constraints section that makes documented data, deployment, and integration limits explicit. The architecture diagram supports arrow-key, Home/End, previous/next-button, and horizontal-scroll navigation. Project pages enter with a short reduced-motion-aware transition; timeline milestones reveal as they enter the viewport.

### Contact form

The form uses browser validation for required fields and email syntax. On submit, `ContactForm` sends a `FormData` POST to `NEXT_PUBLIC_FORMSPREE_ENDPOINT`. A successful response displays a confirmation; a failed response displays an error, and the contact section also exposes direct email and phone links.

The endpoint is configured in the local `.env.local` used for this check, and one explicitly authorized QA submission returned HTTP 200. This does **not** prove the Vercel Production or Preview environment has the same variable: `NEXT_PUBLIC_*` values are read at build time. Confirm the value in Vercel Project Settings and redeploy. The Formspree endpoint is public client configuration, not a place for a secret API key.

### Theme and assistant

The theme preference is stored in browser `localStorage`. The portfolio assistant searches the local project data and provides links; it does not call a model API or persist chat history. Voice features depend on browser speech APIs and permissions.

## Timeline content

The home page timeline combines education and project milestones in chronological order:

- 2020 — SSLC, Chattanchal Higher Secondary School
- 2022 — Higher Secondary (+2), Chattanchal Higher Secondary School
- 2022–2026 — B.Tech in Computer Science and Engineering, LBS College of Engineering
- 2023–2024 — Inventory Management System
- 2024–2025 — CoinVision
- 2025–2026 — MindMate
- Nov 2025–Feb 2026 — Infosys Springboard AI/ML internship and oil-spill project

Project milestones link directly to their case studies. The timeline is an ordered list, and a navigation link and command-palette action make it discoverable.

Timeline milestone cards reveal as they enter the viewport. The effect respects the user's reduced-motion preference.

## SDE quality evaluation

| Area | Finding | Assessment |
| --- | --- | --- |
| Latency | In a local production build, 120 requests across `/`, `/project/mindmate`, and the resume PDF had p50 28.56 ms, p95 68.12 ms, and p99 83.05 ms. | Good local smoke result; not a user-facing production measurement. |
| Throughput | The same 120 requests completed at approximately 293 requests/second with 10 concurrent workers and no failures. | Useful for detecting obvious regressions only. It does not model real network latency, TLS, a CDN, cold starts, or sustained load. |
| Availability | All 120 benchmark requests returned HTTP 200. No uptime/SLA measurement was made. | The repository has no health-check route, uptime monitor, or application-level failover. |
| Redundancy | Project content is stateless and has no database to replicate. | Redundancy and regional failover depend on the hosting platform; they are not demonstrated by this repository. |
| Scalability | The home page and project pages are statically generated. | Well-suited to CDN caching. Image optimization and contact delivery still depend on the Next.js host and Formspree, respectively. |
| Resilience | The form shows an error on failure and provides direct email as an alternative. | No retry queue or offline delivery is implemented; failed submissions must be sent again or emailed directly. |
| Security | `npm audit` reports zero vulnerabilities after compatible dependency updates. Responses include `nosniff`, `DENY` framing, a strict-origin referrer policy, and a permissions policy that preserves same-origin microphone use. | Good baseline for a public portfolio. A Content Security Policy and HSTS are not configured; review CSP with the production scripts/styles and enable HSTS at the HTTPS deployment edge. |
| Privacy | Contact messages are sent to Formspree. No application database stores them. | Add a short privacy notice explaining the third-party form processor and its retention policy. |
| Observability | No application metrics, tracing, structured logging, or uptime integration is configured in the repository. | Add host-level monitoring and a synthetic check for the homepage, one project route, the resume asset, and the contact form. |
| Accessibility | Home, project, and not-found pages each expose one main landmark. The architecture toolbar supports keyboard navigation, and the search dialog and project constraints have accessible labels/structure. | Browser smoke checks covered keyboard navigation and a mobile viewport. This is not a full WCAG audit; test contrast, zoom, and screen readers before claiming conformance. |
| SEO | The root layout defines a title, description, keywords, and author metadata. | Consider adding a sitemap and canonical/OG metadata when the final production domain is known. |
| Test/release process | ESLint, production build, and browser smoke checks passed. Checks confirmed all six project routes show constraints and one main landmark, architecture keyboard navigation reaches the final step, the light-theme search panel is opaque, and project navigation animates. | There is no repository test script or automated browser-test suite yet. Add CI checks and durable route/form tests. |

### Local measurement details

Measurements were taken on 2026-12-03 against `next start` using Node.js 20.19.0, after a production build. A Python standard-library client made 120 HTTP GET requests, rotating evenly across the home page, one generated project page, and the PDF, with 10 concurrent workers. All 120 returned HTTP 200. The optimized portrait endpoint returned HTTP 200 and `image/jpeg`.

These are loopback measurements from one shared development environment. They exclude real user geography, DNS, TLS, CDN cache misses, browser rendering, and production traffic. Do not publish them as a production SLO or capacity promise; repeat the test against the deployed URL with a representative load tool.

## Security and operations notes

- The Next.js version in the lockfile was updated to 16.5.0 through compatible dependency updates. The post-update full audit found zero vulnerabilities.
- No custom API routes, authentication system, or server-side user-data store are present.
- The browser-facing Formspree endpoint is visible to users by design. Use Formspree's spam controls and never put private credentials in a `NEXT_PUBLIC_*` variable.
- Security headers are set in `next.config.ts`. A stricter Content Security Policy needs a deliberate review because Next.js and the animation library use generated scripts/styles.
- Vercel account settings and production deployment health are outside this repository; verify the environment variable, HTTPS behavior, headers, and uptime from the deployed site.

## Validation commands

```bash
npm install
npm run lint
npm run build
npm audit
npm run start
```
