// vite.config.js

import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite'
import blog from './blog/vite-blog.js';

const staticPages = new Set(['/dos', '/garagiste/support', '/garagiste/privacy']);

const publicPageRoutes = {
    name: 'public-page-routes',
    configureServer(server) {
        server.middlewares.use((request, _response, next) => {
            const url = new URL(request.url, 'http://localhost');
            const path = url.pathname.replace(/\/$/, '');
            if (staticPages.has(path)) request.url = path + '/index.html' + url.search;
            next();
        });
    },
};

export default defineConfig({
    plugins: [
        react(),
        blog(),
        publicPageRoutes,
        tailwindcss({
            // LÄGG TILL DENNA 'content' SEKTION
            content: [
                "./index.html",
                "./src/**/*.{js,ts,jsx,tsx}", // Skanna alla dina React-komponenter i src/
            ],
        }),
    ],
    build: {
        rollupOptions: {
            output: {
                entryFileNames: 'assets/[name].js',
                chunkFileNames: 'assets/[name].js',
                assetFileNames: 'assets/[name].[ext]'
            }
        }
    },
    server: {
        mimeTypes: {
            'text/javascript': ['jsx']
        }
    }
});
