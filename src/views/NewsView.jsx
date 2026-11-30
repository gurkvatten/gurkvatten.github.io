import posts from 'virtual:blog-posts';
import { content } from '../data/portfolio';

const archives = { sv: '/blogg/', en: '/blogg/en/' };

// eslint-disable-next-line react/prop-types
export default function NewsView({ lang }) {
    const news = content[lang].news;
    const latestPosts = posts[lang].slice(0, 3);

    return (
        <section id="news" className="py-14 md:py-20 bg-base-200/30">
            <div className="max-w-6xl mx-auto px-5">
                <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
                    <h2 className="text-4xl md:text-5xl font-black tracking-tight">
                        {news.titleLead} <span className="text-primary">{news.titleHighlight}</span>
                    </h2>
                    <a className="btn btn-primary" href={archives[lang]}>{news.archive}</a>
                </div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {latestPosts.map((post) => (
                        <article key={post.href} className="portfolio-card flex flex-col items-start p-5">
                            <time dateTime={post.date} className="chip chip-yellow tabular-nums mb-4">{post.label}</time>
                            <h3 lang={post.lang} className="text-2xl leading-tight mb-3">
                                <a className="hover:underline" href={post.href}>{post.title}</a>
                            </h3>
                            <p lang={post.lang} className="leading-relaxed mb-5">{post.excerpt}</p>
                            <a className="mt-auto font-bold text-primary underline underline-offset-4" href={post.href}>
                                {news.read}
                            </a>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}
