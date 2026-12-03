# Portfolio Production and Engineering Checkpoint

Date: 2026-12-03

## Scope

This checkpoint covers the portfolio implementation, automated browser checks, contact-form reliability, SEO, responsive behavior, accessibility hardening, security headers, assistant behavior, and engineering documentation.

Live device, real inbox, Lighthouse, domain DNS, public hosting, and private Formspree/Vercel settings require manual verification outside this repository.

## Implemented

### Hero and recruiter communication
- Strengthened the hero role line to: Software Developer, AI/ML, and Full Stack.
- Added a direct summary of the technologies and systems built.
- Retained the resume download, project CTA, and contact CTA.

### Contact form reliability
- Rejects empty and whitespace-only fields.
- Uses browser email validation and bounded input lengths.
- Preserves existing subject and message drafts when a quick template is selected.
- Prevents duplicate submission while a request is in progress.
- Uses a 15-second abort timeout.
- Reports configuration, timeout, network, and server errors through visible feedback.

### Theme resilience
- Wrapped theme reads and writes in storage guards.
- The in-memory theme still works when LocalStorage is blocked.

### Project case studies
- All six project routes have unique Next.js metadata.
- Project pages include overview, responsibility, implementation, features, constraints, architecture, technology, and previous/next navigation.
- Machine-learning metric descriptions identify their context rather than presenting isolated percentages.

### Search and assistant
- Added a safer project-ranking implementation for explicit project queries.
- Ambiguous matches can return no false first result instead of arbitrarily selecting a project.
- Unsupported voice input has a text fallback.
- Keyboard search supports Ctrl/Cmd+K, Escape, arrow keys, and Enter.

### SEO and discovery
- Added canonical metadata at the site level.
- Added Open Graph and Twitter card metadata.
- Added project-specific titles and descriptions.
- Added `sitemap.xml` and `robots.txt`.

### Security and reliability
- Existing security headers remain enabled.
- Added HSTS and Cross-Origin-Opener-Policy headers.
- Invalid routes use the custom 404 page.
- Direct project URLs are generated through `generateStaticParams`.
- Dependencies are maintained through npm lock resolution.

### Automated testing
- Added Playwright.
- Added Chromium browser configuration.
- Added tests for the homepage, project routes, resume, 404 behavior, contact validation, quick-template draft preservation, network failure feedback, command palette keyboard use, five responsive widths, blocked storage, and browser history.
- Added GitHub Actions to run lint, build, and Playwright in CI.

## Test Matrix

| Area | Automated | Manual follow-up |
| --- | --- | --- |
| Homepage and resume | Yes | Public URL and mobile browser check |
| Six project routes | Yes | Live CDN/DNS check |
| 404 route | Yes | Final deployment route check |
| Contact validation | Yes | Real Formspree inbox delivery |
| Contact timeout/network | Network abort check | Slow-network reproduction |
| Duplicate submission | Implementation check | Live rapid-click reproduction |
| Quick templates | Yes | Draft-preservation UX review |
| 320/360/390/768/1440 widths | Yes | Real Safari/Chrome devices |
| Blocked storage | Yes | Safari private mode |
| Both themes | Partial | Visual contrast review |
| Command palette | Yes | Platform-specific Ctrl/Cmd behavior |
| Project navigation/history | Yes | Real browser history |
| Security headers | Build/config check | Inspect deployed response headers |
| Lighthouse | No | Run on mobile and desktop |
| Dependency vulnerabilities | npm audit via build environment | Run `npm audit` and track advisories |
| Search Console | No | Verify domain ownership and indexing |
| Core Web Vitals | No | Inspect field data after traffic |

## Commands

```bash
npm install
npm run lint
npm run build
npm run test:e2e
PLAYWRIGHT_BASE_URL=https://shivanandhv.vercel.app npm run test:e2e
```

GitHub Actions runs `npm run lint`, `npm run build`, and `npm run test:e2e` on pushes and pull requests.

## Verified 2026-12-03

- Public deployment returned HTTP 200 for `/`, `/robots.txt`, `/sitemap.xml`, `/Shivanandh_V_Resume.pdf`, and all six project routes.
- An unknown route returned HTTP 404.
- Public GitHub repository probes passed after correcting:
  - CoinVision: `KL1student/Coinvision-`
  - Inventory: `KL1student/InventoryManagement`
- MindMate is not publicly available under the previous repository name, so the project now links to the public GitHub profile and is documented for public-source follow-up.
- Production response headers included HSTS, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, Referrer Policy, and Permissions Policy.
- Mobile Lighthouse: Performance 89, Accessibility 100, Best Practices 100, SEO 100.
- Desktop Lighthouse: Performance 100, Accessibility 96, Best Practices 100, SEO 100.
- Local Playwright: 11 browser checks passed.
- Production Playwright: 11 browser checks passed.
- Dependency audit: 0 vulnerabilities.
- Source secret-pattern scan: no common API key or private-key patterns found.

## Remaining Production Checklist

### P0
- [ ] Verify public URL in Chrome incognito.
- [ ] Verify Android Chrome on mobile data and Wi-Fi.
- [ ] Verify iOS Safari.
- [ ] Confirm old-domain redirects.
- [ ] Submit a real Formspree message and confirm inbox delivery.
- [ ] Review public repository links and permissions.
- [ ] Inspect deployed response headers.

### Contact form
- [ ] Confirm anti-spam/honeypot and reCAPTCHA settings in Formspree.
- [ ] Measure successful submission, network failure, timeout, and rapid repeat submissions.
- [ ] Confirm Formspree environment variable is set in Vercel.

### Responsive and accessibility
- [ ] Test 320px, 360px, 390px, 768px, 1440px, and landscape.
- [ ] Perform keyboard-only navigation and visible-focus review.
- [ ] Validate modal focus management with screen readers.
- [ ] Test 200% zoom and reduced motion.
- [ ] Run an automated WCAG AA pass and manual color/contrast review.

### SEO and performance
- [ ] Run mobile and desktop Lighthouse.
- [ ] Verify canonical URLs.
- [ ] Verify social preview metadata.
- [ ] Submit sitemap to Search Console.
- [ ] Measure Core Web Vitals from real traffic.

### Security and reliability
- [ ] Run `npm audit`.
- [ ] Run secret scanning on pushed history.
- [ ] Review personal information for necessity.
- [ ] Verify no browser console errors.
- [ ] Add uptime monitoring after deployment.

## Engineering Evidence

The architecture and implementation detail already present in project case studies should be backed with:

- Dataset or fixture size.
- Evaluation split and metric definition.
- Baseline comparison.
- Model or application limitations.
- Test commands and observed results.
- Demonstrations or screenshots.
- Source links and licenses where applicable.

Unfinished RAG work should not be presented as completed until implementation, evaluation, and repository evidence are available.
