import { readdirSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import MarkdownIt from 'markdown-it';

const postsDirectory = new URL('./posts/', import.meta.url);
const markdown = new MarkdownIt();
const escape = markdown.utils.escapeHtml;
const metadataModule = 'virtual:blog-posts';
const locales = {
    sv: {
        archive: '/blogg/',
        heading: 'Blogg',
        allPosts: '← Alla inlägg',
        backHome: '← Till skrivbordet',
        statusPosts: 'inlägg',
    },
    en: {
        archive: '/blogg/en/',
        heading: 'Blog',
        allPosts: '← All posts',
        backHome: '← Back to desktop',
        statusPosts: 'posts',
    },
};

function readPosts() {
    const posts = new Map();
    for (const lang of Object.keys(locales)) {
        const directory = new URL(`${lang}/`, postsDirectory);
        for (const filename of readdirSync(directory).filter((name) => name.endsWith('.md'))) {
            const match = /^(\d{4}-(?:0[1-9]|1[0-2])(?:-\d{2})?)-([a-z0-9]+(?:-[a-z0-9]+)*)\.md$/.exec(filename);
            if (!match) throw new Error(`Invalid blog filename: ${lang}/${filename}`);
            const [, date, slug] = match;
            const parsedDate = new Date(`${date.length === 7 ? date + '-01' : date}T00:00:00Z`);
            if (!Number.isFinite(parsedDate.valueOf()) || !parsedDate.toISOString().startsWith(date)) {
                throw new Error(`Invalid blog date: ${lang}/${filename}`);
            }
            const text = readFileSync(new URL(filename, directory), 'utf8').trim();
            const [, title, body] = /^# ([^\n]+)\r?\n\s*([\s\S]+)$/.exec(text) ?? [];
            if (!title || !body) throw new Error(`A title and body are required: ${lang}/${filename}`);
            const tokens = markdown.parse(body, {});
            const firstParagraph = tokens.findIndex((token) => token.type === 'paragraph_open');
            if (firstParagraph === -1) throw new Error(`An introductory paragraph is required: ${lang}/${filename}`);
            const excerpt = tokens[firstParagraph + 1].children.map((token) => token.content).join('');
            const translations = posts.get(slug) ?? {};
            if (translations[lang]) throw new Error(`Duplicate blog slug: ${lang}/${slug}`);
            translations[lang] = { slug, lang, date, title: title.trim(), excerpt, html: markdown.render(body) };
            posts.set(slug, translations);
        }
    }
    return Object.fromEntries(Object.entries(locales).map(([lang, { archive }]) => {
        const articles = Array.from(posts, ([slug, translations]) => {
            const post = translations[lang] ?? translations.sv ?? translations.en;
            const label = new Intl.DateTimeFormat(lang, {
                year: 'numeric',
                month: 'long',
                ...(post.date.length === 10 && { day: 'numeric' }),
                timeZone: 'UTC',
            }).format(new Date(post.date));
            return { ...post, slug, label, href: `${archive}${slug}/` };
        }).sort((a, b) => b.date.localeCompare(a.date) || a.href.localeCompare(b.href));
        return [lang, articles];
    }));
}

function renderPage(lang, title, windowTitle, statusLeft, main) {
    const { backHome } = locales[lang];
    return `<!doctype html>
<html lang="${lang}">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>${escape(title)} | Johan Karlsson</title>
    <link rel="icon" href="/favicon.png">
    <link rel="stylesheet" href="/site.css">
    <link rel="stylesheet" href="/blog.css">
    <script src="/theme.js"></script>
    <script type="module" src="/site-header.js"></script>
</head>
<body class="project-page">
    <header class="site-header"><portfolio-header></portfolio-header></header>
    <main class="site-grid blog-main">
        <div class="sub-window">
            <div class="sub-window-titlebar">
                <a class="sub-window-close" href="/" aria-label="${escape(backHome)}" title="${escape(backHome)}"></a>
                <div class="sub-window-pinstripes" aria-hidden="true"></div>
                <span class="sub-window-title">${escape(windowTitle)}</span>
                <div class="sub-window-pinstripes" aria-hidden="true"></div>
            </div>
            <div class="sub-window-body">
                ${main}
            </div>
            <div class="sub-window-statusbar">
                <span>${escape(statusLeft)}</span>
                <a href="/">${escape(backHome)}</a>
            </div>
        </div>
    </main>
</body>
</html>`;
}

function renderPages(posts) {
    const pages = new Map();
    for (const [lang, articles] of Object.entries(posts)) {
        const { archive, heading, allPosts, backHome, statusPosts } = locales[lang];
        const entries = articles.map(({ lang: articleLang, title, href, date, label, excerpt }) => `
            <li class="blog-card">
                <time datetime="${date}">${label}</time>
                <h2 lang="${articleLang}"><a href="${href}">${escape(title)}</a></h2>
                <p lang="${articleLang}">${escape(excerpt)}</p>
            </li>`).join('');
        pages.set(
            archive,
            renderPage(
                lang,
                heading,
                `${heading} — Johan Karlsson`,
                `${articles.length} ${statusPosts}`,
                `<div class="blog-back-row">
                    <h1 style="margin:0">${heading}</h1>
                    <a class="sub-btn alt" href="/">${backHome}</a>
                </div>
                <ul class="blog-list">${entries}</ul>`,
            ),
        );

        for (const post of articles) {
            pages.set(
                post.href,
                renderPage(
                    lang,
                    post.title,
                    post.title,
                    `${post.label} · Johan Karlsson`,
                    `<article>
                        <div class="blog-back-row">
                            <a class="sub-btn alt" href="${archive}">${allPosts}</a>
                        </div>
                        <header class="blog-heading">
                            <time datetime="${post.date}">${post.label}</time>
                            <h1 lang="${post.lang}">${escape(post.title)}</h1>
                        </header>
                        <div class="blog-prose" lang="${post.lang}">${post.html}</div>
                    </article>`,
                ),
            );
        }
    }
    return pages;
}

export default function blog() {
    return {
        name: 'portfolio-blog',
        resolveId(id) {
            if (id === metadataModule) return '\0' + metadataModule;
        },
        load(id) {
            if (id !== '\0' + metadataModule) return;
            return `export default ${JSON.stringify(readPosts())};`;
        },
        generateBundle() {
            for (const [route, html] of renderPages(readPosts())) {
                this.emitFile({ type: 'asset', fileName: `${route.slice(1)}index.html`, source: html });
            }
        },
        configureServer(server) {
            const directory = fileURLToPath(postsDirectory);
            server.watcher.add(directory);
            server.watcher.on('all', (event, file) => {
                if (!['add', 'change', 'unlink'].includes(event) || !file.startsWith(directory) || !file.endsWith('.md')) return;
                const module = server.moduleGraph.getModuleById('\0' + metadataModule);
                if (module) server.moduleGraph.invalidateModule(module);
                server.ws.send({ type: 'full-reload' });
            });
            server.middlewares.use((request, response, next) => {
                const pathname = new URL(request.url, 'http://localhost').pathname;
                if (!/^\/blogg(?:\/|$)/.test(pathname)) return next();
                const route = pathname.replace(/\/index\.html$/, '/').replace(/\/?$/, '/');
                const page = renderPages(readPosts()).get(route);
                if (!page) {
                    response.statusCode = 404;
                    response.end('Blog post not found');
                    return;
                }
                response.setHeader('Content-Type', 'text/html; charset=utf-8');
                response.end(page);
            });
        },
    };
}
