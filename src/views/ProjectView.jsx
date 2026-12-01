/* eslint-disable react/prop-types */
import { useState } from 'react';
import { FaApple } from 'react-icons/fa';
import { APPSTORE, content, garagisteIcon } from '../data/portfolio';

export default function ProjectView({ lang, onOpenWindow }) {
    const project = content[lang].project;
    const [selectedShot, setSelectedShot] = useState(null);

    const supportLabel = lang === 'sv' ? 'Support' : 'Support';
    const privacyLabel = lang === 'sv' ? 'Integritetspolicy' : 'Privacy Policy';
    const closePreviewLabel = lang === 'sv' ? 'Stäng förhandsvisning' : 'Close preview';

    return (
        <div className="desk-pane-pad desk-project-pane">
            <div className="desk-project-hero">
                <img
                    src={garagisteIcon}
                    alt="Garagiste Racing Manager"
                    className="desk-project-icon"
                />
                <div className="desk-project-intro">
                    <div className="desk-project-title-row">
                        <h2 className="desk-section-title">
                            {project.titleLead} <span className="desk-accent-text">{project.titleHighlight}</span>
                        </h2>
                        <span className="desk-tag desk-tag-accent">{project.releaseLabel}</span>
                    </div>
                    <p className="desk-project-copy">{project.intro}</p>
                    <div className="desk-chip-wrap desk-project-tags">
                        {project.tags.map((tag) => (
                            <span key={tag} className="desk-chip desk-chip-sm">
                                {tag}
                            </span>
                        ))}
                    </div>
                    <div className="desk-project-actions">
                        <a
                            href={APPSTORE}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="desk-btn desk-btn-primary"
                        >
                            <FaApple size={14} /> {project.ctaPrimary}
                        </a>
                        {onOpenWindow ? (
                            <>
                                <button type="button" className="desk-btn" onClick={() => onOpenWindow('support')}>
                                    {supportLabel}
                                </button>
                                <button type="button" className="desk-btn" onClick={() => onOpenWindow('privacy')}>
                                    {privacyLabel}
                                </button>
                            </>
                        ) : (
                            <>
                                <a href="/garagiste/support/" className="desk-btn">
                                    {supportLabel}
                                </a>
                                <a href="/garagiste/privacy/" className="desk-btn">
                                    {privacyLabel}
                                </a>
                            </>
                        )}
                    </div>
                </div>
            </div>

            <div className="desk-features-grid">
                {project.features.map(({ icon: FeatureIcon, title, description }) => (
                    <div key={title} className="desk-inset-card desk-feature-card">
                        <div className="desk-feature-head">
                            <FeatureIcon className="desk-feature-icon" />
                            <h3>{title}</h3>
                        </div>
                        <p>{description}</p>
                    </div>
                ))}
            </div>

            <div className="desk-shots-section">
                <h3 className="desk-subhead">
                    {project.screenshotsLead} <span className="desk-accent-text">{project.screenshotsHighlight}</span>
                </h3>
                <div className="desk-shots-grid">
                    {project.screenshots.map((shot) => (
                        <button
                            key={shot.src}
                            type="button"
                            className="desk-shot-card"
                            onClick={() => setSelectedShot(shot)}
                        >
                            <img src={shot.src} alt={shot.title} loading="lazy" className="desk-shot-img" />
                            <span className="desk-shot-title">{shot.title}</span>
                            <span className="desk-shot-desc">{shot.description}</span>
                        </button>
                    ))}
                </div>
            </div>

            <div className="desk-release-banner">
                <h4>{project.releaseTitle}</h4>
                <p>{project.releaseBody}</p>
                <a href={APPSTORE} target="_blank" rel="noopener noreferrer" className="desk-btn desk-btn-primary">
                    {project.releaseLink}
                </a>
            </div>

            {selectedShot && (
                <div
                    className="desk-lightbox-backdrop"
                    role="dialog"
                    aria-modal="true"
                    aria-label={selectedShot.title}
                    onClick={() => setSelectedShot(null)}
                >
                    <div className="desk-lightbox-window" onClick={(e) => e.stopPropagation()}>
                        <div className="desk-titlebar">
                            <div className="desk-titlebar-left">
                                <button
                                    type="button"
                                    className="desk-win-btn desk-btn-close"
                                    onClick={() => setSelectedShot(null)}
                                    aria-label={closePreviewLabel}
                                />
                            </div>
                            <div className="desk-pinstripes" aria-hidden="true" />
                            <div className="desk-title-cluster">
                                <span className="desk-title-text">{selectedShot.title}</span>
                            </div>
                            <div className="desk-pinstripes" aria-hidden="true" />
                            <div className="desk-titlebar-right" />
                        </div>
                        <div className="desk-lightbox-body">
                            <img src={selectedShot.src} alt={selectedShot.title} />
                            <p>{selectedShot.description}</p>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
