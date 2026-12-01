/* eslint-disable react/prop-types */
import { content } from '../data/portfolio';
import { WelcomeIcon } from './DesktopIcons';

export default function AboutDialog({ lang, onClose }) {
    const footer = content[lang].footer;
    const t = lang === 'sv'
        ? {
            title: 'Om denna portfolio',
            system: 'Johan Karlsson Portfolio',
            owner: 'Johan Karlsson',
            stack: 'React · Vite · Tailwind CSS',
            ok: 'OK',
        }
        : {
            title: 'About This Portfolio',
            system: 'Johan Karlsson Portfolio',
            owner: 'Johan Karlsson',
            stack: 'React · Vite · Tailwind CSS',
            ok: 'OK',
        };

    return (
        <div
            className="desk-lightbox-backdrop"
            role="dialog"
            aria-modal="true"
            aria-label={t.title}
            onClick={onClose}
        >
            <div className="desk-about-dialog" onClick={(e) => e.stopPropagation()}>
                <div className="desk-titlebar">
                    <div className="desk-titlebar-left">
                        <button
                            type="button"
                            className="desk-win-btn desk-btn-close"
                            onClick={onClose}
                            aria-label="Close"
                        />
                    </div>
                    <div className="desk-pinstripes" aria-hidden="true" />
                    <div className="desk-title-cluster">
                        <span className="desk-title-text">{t.title}</span>
                    </div>
                    <div className="desk-pinstripes" aria-hidden="true" />
                    <div className="desk-titlebar-right" />
                </div>
                <div className="desk-about-body">
                    <div className="desk-about-icon">
                        <WelcomeIcon size={56} />
                    </div>
                    <h3 className="desk-about-system">{t.system}</h3>
                    <p className="desk-about-owner">{t.owner} — {footer.role}</p>
                    <p className="desk-about-stack">{t.stack}</p>
                    <p className="desk-about-copy">{footer.copyright}</p>
                    <button type="button" className="desk-btn desk-btn-primary" onClick={onClose}>
                        {t.ok}
                    </button>
                </div>
            </div>
        </div>
    );
}
