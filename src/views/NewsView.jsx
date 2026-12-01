/* eslint-disable react/prop-types */
import posts from 'virtual:blog-posts';
import { content } from '../data/portfolio';

const archives = { sv: '/blogg/', en: '/blogg/en/' };

export default function NewsView({ lang }) {
    const news = content[lang].news;
    const allPosts = posts[lang] ?? [];

    return (
        <div className="desk-pane-pad">
            <div className="desk-news-top">
                <h2 id="news-title" className="desk-section-title">
                    {news.titleLead} {news.titleHighlight}
                </h2>
                <a className="desk-btn" href={archives[lang]}>{news.archive}</a>
            </div>

            <div className="desk-news-grid">
                {allPosts.map((post) => (
                    <article key={post.href} className="desk-news-card" lang={post.lang}>
                        <time dateTime={post.date} className="desk-date-pill">{post.label}</time>
                        <h3 className="desk-news-title"><a href={post.href}>{post.title}</a></h3>
                        <p>{post.excerpt}</p>
                        <a className="desk-btn" href={post.href} aria-label={`${news.read} – ${post.title}`}>
                            {news.read}
                        </a>
                    </article>
                ))}
            </div>
        </div>
    );
}
