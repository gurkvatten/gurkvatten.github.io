import { content, typeLabel, typeStyle } from '../data/portfolio';

// eslint-disable-next-line react/prop-types
export default function TimelineView({ lang }) {
    const timeline = content[lang].timeline;

    return (
        <section id="timeline" className="py-14 md:py-20">
            <div className="max-w-6xl mx-auto px-5">
                <div className="mb-12">
                    <h2 className="text-4xl md:text-5xl font-black tracking-tight">{timeline.title}</h2>
                </div>

                <div className="space-y-4">
                    {timeline.items.map(({ period, type, title, subtitle, body }) => (
                        <div key={title} className="grid md:grid-cols-[180px_1fr] gap-4 group">
                            <div className="flex md:flex-col items-start gap-2 md:pt-1">
                                <span className="text-sm font-mono font-semibold text-primary whitespace-nowrap">{period}</span>
                                <span className={`text-xs font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${typeStyle[type]}`}>
                                    {typeLabel[lang][type]}
                                </span>
                            </div>
                            <div className="portfolio-card p-5 group-hover:border-primary/25 transition-colors duration-200">
                                <h3 className="text-lg font-bold mb-0.5">{title}</h3>
                                <p className="text-primary text-sm font-medium mb-2">{subtitle}</p>
                                {body && <p className="text-base-content/45 text-sm leading-relaxed">{body}</p>}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
