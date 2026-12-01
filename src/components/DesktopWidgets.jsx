/* eslint-disable react/prop-types */
import posts from 'virtual:blog-posts';
import { APPSTORE, content, garagisteIcon } from '../data/portfolio';
import { NewsIcon } from './DesktopIcons';

export default function DesktopWidgets({
    lang,
    dismissed,
    onDismiss,
    onOpenProject,
    onOpenNews,
    onOpenPost,
}) {
    const project = content[lang].project;
    const news = content[lang].news;
    const latestPost = posts[lang]?.[0];

    const exploreLabel = lang === 'sv' ? 'Öppna Garagiste' : 'Open Garagiste';
    const appStoreLabel = 'App Store';
    const dismissLabel = lang === 'sv' ? 'Stäng kort' : 'Dismiss card';

    return (
        <aside className="desk-widgets" aria-label={lang === 'sv' ? 'Snabbkort' : 'Desktop Cards'}>
            {!dismissed.project && (
                <div className="desk-widget-card">
                    <button
                        type="button"
                        className="desk-widget-dismiss"
                        onClick={() => onDismiss('project')}
                        aria-label={dismissLabel}
                        title={dismissLabel}
                    >
                        ×
                    </button>
                    <div className="desk-widget-top">
                        <img
                            src={garagisteIcon}
                            alt="Garagiste Racing Manager"
                            className="desk-widget-appicon"
                        />
                        <div className="desk-widget-copy">
                            <div className="desk-widget-heading-row">
                                <h3>{project.titleLead} {project.titleHighlight}</h3>
                                <span className="desk-tag desk-tag-accent">{project.releaseLabel}</span>
                            </div>
                            <p>{project.releaseBody}</p>
                        </div>
                    </div>
                    <div className="desk-widget-actions">
                        <button type="button" className="desk-btn desk-btn-primary" onClick={onOpenProject}>
                            {exploreLabel}
                        </button>
                        <a href={APPSTORE} target="_blank" rel="noopener noreferrer" className="desk-btn">
                            {appStoreLabel} ↗
                        </a>
                    </div>
                </div>
            )}

            {!dismissed.news && latestPost && (
                <div className="desk-widget-card">
                    <button
                        type="button"
                        className="desk-widget-dismiss"
                        onClick={() => onDismiss('news')}
                        aria-label={dismissLabel}
                        title={dismissLabel}
                    >
                        ×
                    </button>
                    <div className="desk-widget-top">
                        <div className="desk-widget-icon-box">
                            <NewsIcon size={40} />
                        </div>
                        <div className="desk-widget-copy">
                            <span className="desk-widget-date">{latestPost.label}</span>
                            <h3 lang={latestPost.lang}>{latestPost.title}</h3>
                            <p lang={latestPost.lang}>{latestPost.excerpt}</p>
                        </div>
                    </div>
                    <div className="desk-widget-actions">
                        <button
                            type="button"
                            className="desk-btn desk-btn-primary"
                            onClick={() => onOpenPost(latestPost.slug)}
                        >
                            {news.read}
                        </button>
                        <button type="button" className="desk-btn" onClick={onOpenNews}>
                            {news.archive}
                        </button>
                    </div>
                </div>
            )}
        </aside>
    );
}
