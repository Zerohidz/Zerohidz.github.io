import { defineConfig } from 'vite';
import { resolve } from 'node:path';
import { renderHome, renderKalender, renderKalenderGizlilik, renderYoutubeResume } from './src/render.ts';

// The page is rendered at build time, so all content works without JavaScript.
export default defineConfig({
    build: {
        rollupOptions: {
            input: {
                home: resolve(import.meta.dirname, 'index.html'),
                youtubeResume: resolve(import.meta.dirname, 'local-youtube-history/index.html'),
                kalender: resolve(import.meta.dirname, 'kalender/index.html'),
                kalenderGizlilik: resolve(import.meta.dirname, 'kalender/gizlilik/index.html'),
            },
        },
    },
    plugins: [
        {
            name: 'render-home',
            transformIndexHtml: (html, context) =>
                html.replace(
                    '<!--app-->',
                    context.path.startsWith('/local-youtube-history/')
                        ? renderYoutubeResume()
                        : context.path.startsWith('/kalender/gizlilik/')
                          ? renderKalenderGizlilik()
                          : context.path.startsWith('/kalender/')
                            ? renderKalender()
                            : renderHome(),
                ),
        },
    ],
});
