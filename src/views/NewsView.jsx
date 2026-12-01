/* eslint-disable react/prop-types */
import posts from 'virtual:blog-posts';
import { content } from '../data/portfolio';

const archives = { sv: '/blogg/', en: '/blogg/en/' };

export default function NewsView({ lang, activeSlug, onSelectSlug }) {
    const news = content[lang].news;
    const allPosts = posts[lang] ?? [];
    const selectedPost = activeSlug
        ? allPosts.find((post) => post.slug === activeSlug)
        : null;

    const backLabel = lang === 'sv' ? '← Alla inlägg' : '← All posts';
    const openStandalone = lang === 'sv' ? 'Öppna som egen sida' : 'Open standalone page';

    if (selectedPost) {
        return (
            <article className="desk-pane-pad desk-article-view">
                <div className="desk-article-toolbar">
                    <button
                        type="button"
                        className="desk-btn"
                        onClick={() => onSelectSlug?.(null)}
                    >
                        {backLabel}
                    </button>
                    <a className="desk-btn" href={selectedPost.href}>
                        {openStandalone} ↗
                    </a>
                </div>

                <header className="desk-article-header">
                    <time dateTime={selectedPost.date} className="desk-date-pill">
                        {selectedPost.label}
                    </time>
                    <h2 lang={selectedPost.lang} className="desk-article-title">
                        {selectedPost.title}
                    </h2>
                </header>

                <div
                    lang={selectedPost.lang}
                    className="desk-article-prose"
                    dangerouslySetInnerHTML={{ __html: selectedPost.html }}
                />
            </article>
        );
    }

    return (
        <div className="desk-pane-pad">
            <div className="desk-news-top">
                <h2 className="desk-section-title">
                    {news.titleLead} <span className="desk-accent-text">{news.titleHighlight}</span>
                </h2>
                <a className="desk-btn" href={archives[lang]}>
                    {openStandalone} ↗
                </a>
            </div>

            <div className="desk-news-grid">
                {allPosts.map((post) => (
                    <article key={post.href} className="desk-inset-card desk-news-card">
                        <time dateTime={post.date} className="desk-date-pill">
                            {post.label}
                        </time>
                        <h3 lang={post.lang} className="desk-news-title">
                            <button
                                type="button"
                                className="desk-news-title-btn"
                                onClick={() => onSelectSlug?.(post.slug)}
                            >
                                {post.title}
                            </button>
                        </h3>
                        <p lang={post.lang} className="desk-news-excerpt">
                            {post.excerpt}
                        </p>
                        <div className="desk-news-card-actions">
                            <button
                                type="button"
                                className="desk-news-read-btn"
                                onClick={() => onSelectSlug?.(post.slug)}
                            >
                                {news.read} →
                            </button>
                        </div>
                    </article>
                ))}
            </div>
        </div>
    );
}
