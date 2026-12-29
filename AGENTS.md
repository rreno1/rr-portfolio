# Portfolio source conventions

- Keep the site static and read-only; do not put private data, credentials, write tokens, or admin logic in client code.
- Preserve the existing appearance, content, accessibility, security policy, and everyday interactions unless the owner explicitly asks to change them.
- Check existing components, feature code and CSS primitives first. Reuse or extend them rather than copy or create competing implementations.
- Keep React components PascalCase, hooks and utilities camelCase, CSS classes kebab-case; use simple feature and file names. Prefer one obvious implementation over unnecessary abstraction.
- Keep review code in src/reviews, static content in src/content, page composition in src/pages, reusable UI in src/components, and its styling in src/styles. Keep shared browser utilities in src/utils.
- Use native dialog, scrolling, observers, and the shared frame scheduler. Release event listeners and animation frames during cleanup.
- Run npm run build and dependency audit; compare home and reviews at 320, 390 and desktop widths in both themes. Test affected controls and preserve CSP and review publication boundaries. Deploy only after approval.
