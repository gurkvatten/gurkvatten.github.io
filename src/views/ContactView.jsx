/* eslint-disable react/prop-types */
import { FaEnvelope, FaGithub, FaLinkedin, FaApple } from 'react-icons/fa';
import { APPSTORE, content, EMAIL, GITHUB, LINKEDIN } from '../data/portfolio';

export default function ContactView({ lang, onOpenWindow }) {
    const hero = content[lang].hero;
    const footer = content[lang].footer;
    const blogHref = lang === 'en' ? '/blogg/en/' : '/blogg/';

    const labels = lang === 'sv'
        ? {
            heading: 'Kontakt & Länkar',
            emailLabel: 'E-post',
            pagesHeading: 'Fler sidor',
            blog: 'Blogg',
            dos: 'Dreams of Speed',
            support: 'Garagiste-support',
            privacy: 'Integritetspolicy',
        }
        : {
            heading: 'Contact & Links',
            emailLabel: 'Email',
            pagesHeading: 'More Pages',
            blog: 'Blog',
            dos: 'Dreams of Speed',
            support: 'Garagiste Support',
            privacy: 'Privacy Policy',
        };

    return (
        <div className="desk-pane-pad desk-contact-pane">
            <div className="desk-contact-header">
                <div>
                    <h2 className="desk-section-title">{hero.firstName} {hero.lastName}</h2>
                    <p className="desk-section-lead">{footer.role}</p>
                </div>
                <div className="desk-status-badge">
                    <span className="desk-status-led" aria-hidden="true" />
                    <span>{hero.available}</span>
                </div>
            </div>

            <fieldset className="desk-groupbox">
                <legend className="desk-groupbox-legend tone-blue">{labels.heading}</legend>
                <div className="desk-contact-links">
                    <a href={EMAIL} className="desk-btn desk-btn-primary">
                        <FaEnvelope size={14} /> {hero.ctaContact}
                    </a>
                    <a href={GITHUB} target="_blank" rel="noopener noreferrer" className="desk-btn">
                        <FaGithub size={14} /> {hero.ctaGithub}
                    </a>
                    <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" className="desk-btn">
                        <FaLinkedin size={14} /> {hero.ctaLinkedin}
                    </a>
                    <a href={APPSTORE} target="_blank" rel="noopener noreferrer" className="desk-btn">
                        <FaApple size={14} /> App Store
                    </a>
                </div>
                <p className="desk-contact-email-line">
                    <span>{labels.emailLabel}:</span>{' '}
                    <a href={EMAIL}>johanwilhelmkarlsson@gmail.com</a>
                </p>
            </fieldset>

            <fieldset className="desk-groupbox">
                <legend className="desk-groupbox-legend tone-green">{labels.pagesHeading}</legend>
                <div className="desk-contact-pages">
                    {onOpenWindow ? (
                        <>
                            <button type="button" className="desk-btn" onClick={() => onOpenWindow('news')}>
                                {labels.blog}
                            </button>
                            <button type="button" className="desk-btn" onClick={() => onOpenWindow('dos')}>
                                {labels.dos}
                            </button>
                            <button type="button" className="desk-btn" onClick={() => onOpenWindow('support')}>
                                {labels.support}
                            </button>
                            <button type="button" className="desk-btn" onClick={() => onOpenWindow('privacy')}>
                                {labels.privacy}
                            </button>
                        </>
                    ) : (
                        <>
                            <a href={blogHref} className="desk-btn">{labels.blog} ↗</a>
                            <a href="/dos/" className="desk-btn">{labels.dos} ↗</a>
                            <a href="/garagiste/support/" className="desk-btn">{labels.support} ↗</a>
                            <a href="/garagiste/privacy/" className="desk-btn">{labels.privacy} ↗</a>
                        </>
                    )}
                </div>
            </fieldset>

            <p className="desk-contact-copyright">{footer.copyright}</p>
        </div>
    );
}
