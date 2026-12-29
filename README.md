# RR Portfolio

Personal portfolio of Romulo Ritz R. Renomeron Jr. A static, single-page React and TypeScript site, styled with CSS and hosted on GitHub Pages.

## Local development

```sh
npm ci
npm run dev
npm run build
npm run preview
```

## Where to edit

- `src/content/`: profile, projects, experience and credentials; each has one clearly named data file.
- `src/pages/`: HomePage and ReviewsPage; `src/sections/`: homepage sections.
- `src/components/`: reusable navigation, footer, section headings, reveal animation, and shared horizontal carousel.
- `src/reviews/`: review data, loading, cards, carousel and email form, shared by both pages.
- `src/hooks/`: theme preference. Native CSS handles smooth scrolling.
- `src/styles/`: global primitives, shared components, homepage sections, reviews and coffee support.
- `src/utils/frameScheduler.ts`: one animation-frame scheduler for navigation, carousel and hero grid.
- `public/images/`: photographs and project images. Add a portrait here and set `profile.photoUrl` to its relative path in `src/content/profile.ts`.

## Deployment

GitHub Actions validates the production build. Only pushes to main (or manual runs on main) publish to GitHub Pages. The custom domain is ritzreno.online. Keep the Pages source set to GitHub Actions.

The PESO project links to its staging site; visitors should not submit real personal data.

## Cursor interactions

`WarpGrid.tsx` draws the hero grid with a bounded Canvas 2D buffer and only animates while responding to pointer movement. Touch users can warp it without blocking scrolling. Project and credential hover effects are CSS-only. Selected Work and Reviews use a shared full-width horizontal carousel with native manual scrolling. Autoplay pauses on hover, touch contact and keyboard focus, then resumes after interaction and scroll momentum end. Only visible carousels animate; reduced-motion users can scroll without autoplay. Reveal animations share an IntersectionObserver. Reduced-motion users get a static grid, and the page scrolls normally.

## Reviews

Visitors fill out the review form and send the prepared message using their email app. No backend or account is required. After receiving consent, append a genuine testimonial to `public/reviews.json` with `name`, `relationship`, and `message` fields, then commit the change. Preserve the reviewer’s original wording. The review section is hidden until a testimonial is published; two or more reviews scroll in a full-width continuous row with manual horizontal scrolling, hover-to-pause and hold-to-pause touch interaction. The animation stops off-screen or when the document is hidden. A single review is centered and stationary; reduced-motion users can scroll without autoplay.

## Code conventions and performance

- React components use PascalCase; hooks use the `use` prefix; state, refs and handlers use descriptive camelCase names. Shared constants use UPPER_SNAKE_CASE.
- CSS selectors use descriptive kebab-case; light and dark colors and glass surfaces use shared custom properties.
- Native browser scrolling, observers and CSS transitions replace animation dependencies. Use the shared frame scheduler, and abort groups of event listeners together during cleanup. Keep resize measurement out of frame callbacks; cancel animations and disconnect observers on cleanup.
- Prefer translucent surfaces and selective blur on stationary desktop cards instead of filtering each moving review card.
- TypeScript rejects unused locals and parameters during the production build.


## Security and publishing

This is a read-only static website. Review submissions open a draft in the visitor's own email app; only an authorized repository change can publish a review or alter portfolio content. Browser developer tools can change a visitor's local display, not the published files. Do not add fake DevTools locks, client-side admin credentials, secrets, or write-access tokens.

The production build applies an allowlisted Content Security Policy and no-referrer policy to both pages, disables source maps, and checks the output and review data. The policy blocks unapproved scripts, inline script injection, external fetches, embedded content and form submissions; the review form keeps its existing email draft workflow. GitHub Pages serves the static output; response-header-only protections (such as HSTS and CSP frame-ancestors) require host support. Keep HTTPS enforcement enabled in GitHub Pages settings. Build checks run in CI, and only the deployment job receives Pages publishing permissions.

Keep files and exported identifiers descriptive. Use the shared PageLayout, Section, HorizontalCarousel, Dialog, ReviewCard and frame scheduler before creating another control. Use the existing glass-surface, field-control and center-icon CSS classes where appropriate. Use stable project IDs, not image filenames, for project-specific styling. Keep public/ limited to intentionally public assets; no private documents or credentials.
