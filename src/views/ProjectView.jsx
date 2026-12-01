/* eslint-disable react/prop-types */
import { useRef, useState } from 'react';
import { FaApple } from 'react-icons/fa';
import { APPSTORE, content, garagisteIcon } from '../data/portfolio';

export default function ProjectView({ lang }) {
    const project = content[lang].project;
    const [selectedShot, setSelectedShot] = useState(null);

    const preview = useRef(null);

    const supportLabel = 'Support';
    const privacyLabel = lang === 'sv' ? 'Integritetspolicy' : 'Privacy Policy';
    const closePreviewLabel = lang === 'sv' ? 'Stäng förhandsvisning' : 'Close preview';

    return (
        <div className="desk-pane-pad desk-project-pane">
            <div className="desk-project-hero">
                <div className="desk-project-intro">
                    <div className="desk-project-title-row">
                        <span className="desk-tag desk-tag-accent">{project.releaseLabel}</span>
                        <h2 id="project-title" className="desk-section-title">
                            {project.titleLead} <span className="desk-accent-text">{project.titleHighlight}</span>
                        </h2>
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
                        <a href="#support" className="desk-btn">{supportLabel}</a>
                        <a href="#privacy" className="desk-btn">{privacyLabel}</a>
                    </div>
                </div>
                <div className="project-art" aria-hidden="true">
                    <img src={project.screenshots[1].src} alt="" className="project-art-screen project-art-screen-back" loading="lazy" />
                    <img src={project.screenshots[0].src} alt="" className="project-art-screen project-art-screen-front" loading="lazy" />
                    <img src={garagisteIcon} alt="" className="desk-project-icon" loading="lazy" />
                </div>
            </div>

            <div className="project-details">
                <div className="desk-features-grid">
                    {project.features.map(({ icon: FeatureIcon, title, description }) => (
                        <div key={title} className="desk-feature-card">
                            <div className="desk-feature-head">
                                <FeatureIcon className="desk-feature-icon" aria-hidden="true" />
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
                                onClick={() => {
                                    setSelectedShot(shot);
                                    preview.current.showModal();
                                }}
                            >
                                <img src={shot.src} alt="" loading="lazy" className="desk-shot-img" />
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
                        {project.releaseLink.replace(/ →$/, '')}
                    </a>
                </div>
            </div>

            <dialog ref={preview} className="shot-dialog" aria-labelledby="shot-preview-title">
                <div className="shot-dialog-header">
                    <h3 id="shot-preview-title">{selectedShot?.title}</h3>
                    <form method="dialog">
                        <button type="submit" className="desk-btn" aria-label={closePreviewLabel}>×</button>
                    </form>
                </div>
                {selectedShot && (
                    <>
                        <img src={selectedShot.src} alt={selectedShot.title} />
                        <p>{selectedShot.description}</p>
                    </>
                )}
            </dialog>
        </div>
    );
}
