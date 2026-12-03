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

- `src/content.ts`: name, bio, projects, skills, experience, credentials, and contact details.
- `src/sections/`: homepage sections.
- `src/components/`: reusable navigation, footer, section headings, and reveal animation.
- `src/hooks/`: theme and smooth scrolling.
- `src/styles/`: global styles, reusable elements, and section layouts.
- `public/images/`: photographs and project images. Add a portrait here and set `profile.photoUrl` to its relative path in `src/content.ts`.

## Deployment

GitHub Actions validates the production build. Only pushes to main (or manual runs on main) publish to GitHub Pages. The custom domain is ritzreno.online. Keep the Pages source set to GitHub Actions.

The PESO project links to its staging site; visitors should not submit real personal data.

## Cursor interactions

`WarpGrid.tsx` draws the hero grid using Canvas 2D and only animates while responding to pointer movement. `PointerCard.tsx` supplies pointer offsets to project and qualification cards. Touch and reduced-motion users get a stable layout without pointer effects. The page scrolls normally.
