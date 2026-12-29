import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// GitHub Pages serves static files and cannot set custom response headers.
// Apply this policy to every production entry before any scripts load.
const contentSecurityPolicy = [
    "default-src 'none'",
    "script-src 'self'",
    "style-src 'self'",
    "img-src 'self' data:",
    "font-src 'self'",
    "connect-src 'self'",
    "base-uri 'none'",
    "form-action 'none'",
    "object-src 'none'",
    "frame-src 'none'",
    "worker-src 'none'",
].join('; ');

export default defineConfig({
    base: './',
    plugins: [
        react(),
        {
            name: 'portfolio-content-security-policy',
            apply: 'build',
            transformIndexHtml: {
                order: 'post',
                handler(html) {
                    return html.replace('<meta charset="UTF-8" />',
                        '<meta charset="UTF-8" />\n        <meta http-equiv="Content-Security-Policy" content="' + contentSecurityPolicy + '" />');
                },
            },
        },
    ],
    build: {
        sourcemap: false,
        rollupOptions: { input: ['index.html', 'reviews/index.html'] },
    },
});
