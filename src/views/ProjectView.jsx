import { FaApple } from 'react-icons/fa';
import { APPSTORE, content, garagisteIcon } from '../data/portfolio';

// eslint-disable-next-line react/prop-types
export default function ProjectView({ lang }) {
    const project = content[lang].project;

    return (
        <section id="projekt" className="py-14 md:py-20">
            <div className="max-w-6xl mx-auto px-5">
                <div className="mb-12">
                    <h2 className="text-4xl md:text-5xl font-black tracking-tight">
                        {project.titleLead} <span className="text-primary">{project.titleHighlight}</span>
                    </h2>
                </div>

                <div className="portfolio-card">
                    <div className="p-6 md:p-10">
                        <div className="flex flex-col sm:flex-row gap-6 mb-10">
                            <div className="relative flex-shrink-0">
                                <img
                                    src={garagisteIcon}
                                    alt="Garagiste Racing Manager"
                                    className="relative w-24 h-24 border-2"
                                />
                            </div>
                            <div className="flex-1">
                                <div className="flex flex-wrap items-center gap-2 mb-2">
                                    <h3 className="text-2xl font-black">{project.titleLead} {project.titleHighlight}</h3>
                                    <span className="badge badge-primary text-xs font-bold">{project.releaseLabel}</span>
                                </div>
                                <p className="text-base-content/55 leading-relaxed mb-4 max-w-2xl text-sm">{project.intro}</p>
                                <div className="flex flex-wrap gap-2 mb-5">
                                    {project.tags.map((tag) => (
                                        <span key={tag} className="text-xs font-medium px-2.5 py-1 rounded-full bg-base-300/60 text-base-content/50 border border-base-content/10">
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                                <a href={APPSTORE} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-sm gap-2">
                                    <FaApple size={13} /> {project.ctaPrimary}
                                </a>
                            </div>
                        </div>

                        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-10">
                            {project.features.map(({ icon: FeatureIcon, title, description }) => (
                                <div key={title} className="portfolio-card p-4">
                                    <FeatureIcon className="text-primary text-xl mb-3" />
                                    <h4 className="font-bold text-sm mb-1">{title}</h4>
                                    <p className="text-base-content/40 text-xs leading-relaxed">{description}</p>
                                </div>
                            ))}
                        </div>

                        <div>
                            <h3 className="text-sm font-bold text-base-content/45 mb-6 uppercase tracking-widest">
                                {project.screenshotsLead} <span className="text-primary">{project.screenshotsHighlight}</span>
                            </h3>
                            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                                {project.screenshots.map(({ src, title, description }) => (
                                    <div key={src} className="flex flex-col items-center gap-3">
                                        <img src={src} alt={title} loading="lazy" className="shot-image" />
                                        <div className="text-center">
                                            <p className="text-xs font-bold text-base-content/55">{title}</p>
                                            <p className="text-xs text-base-content/30 mt-0.5">{description}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="mt-10 text-center portfolio-card p-6">
                            <h4 className="text-xl font-bold mb-2">{project.releaseTitle}</h4>
                            <p className="text-base-content/45 text-sm mb-4 max-w-md mx-auto leading-relaxed">{project.releaseBody}</p>
                            <a href={APPSTORE} target="_blank" rel="noopener noreferrer" className="text-primary font-bold text-sm hover:opacity-70 transition-opacity duration-150">
                                {project.releaseLink}
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
