/* eslint-disable react/prop-types */
import { FaEnvelope, FaGithub, FaLinkedin } from 'react-icons/fa';
import { content, EMAIL, GITHUB, LINKEDIN, profilBild } from '../data/portfolio';
import { ExperienceIcon, FolderIcon } from '../components/DesktopIcons';

export default function HeroView({ lang, isMobile = false, onOpenWindow }) {
    const t = content[lang].hero;
    const projectBtnLabel = lang === 'sv'
        ? 'Utforska Garagiste Racing Manager'
        : 'Explore Garagiste Racing Manager';
    const experienceBtnLabel = lang === 'sv'
        ? 'Visa färdigheter & erfarenhet'
        : 'View skills & experience';

    return (
        <div className="desk-welcome-layout">
            <div className="desk-welcome-photo-col">
                <div className="desk-photo-frame">
                    <img src={profilBild} alt="Johan Karlsson" className="desk-portrait-img" />
                </div>
                <div className="desk-status-badge">
                    <span className="desk-status-led" aria-hidden="true" />
                    <span>{t.available}</span>
                </div>
            </div>

            <div className="desk-welcome-copy-col">
                <h1 className="desk-welcome-heading">
                    {t.firstName} {t.lastName}
                </h1>
                <p className="desk-welcome-role">{t.titleRole}</p>
                <hr className="desk-divider" />
                <p className="desk-welcome-body">{t.body}</p>

                <div className="desk-welcome-links">
                    <a href={EMAIL} className="desk-btn desk-btn-primary">
                        <FaEnvelope size={13} /> {t.ctaContact}
                    </a>
                    <a href={GITHUB} target="_blank" rel="noopener noreferrer" className="desk-btn">
                        <FaGithub size={13} /> {t.ctaGithub}
                    </a>
                    <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" className="desk-btn">
                        <FaLinkedin size={13} /> {t.ctaLinkedin}
                    </a>
                </div>

                {onOpenWindow && (
                    <div className="desk-welcome-launchers">
                        <button
                            type="button"
                            className="desk-launcher-btn desk-launcher-accent"
                            onClick={() => onOpenWindow('projekt')}
                        >
                            <FolderIcon size={20} />
                            <span>{projectBtnLabel}</span>
                        </button>
                        <button
                            type="button"
                            className="desk-launcher-btn"
                            onClick={() => {
                                onOpenWindow('skills');
                                if (!isMobile) onOpenWindow('timeline');
                            }}
                        >
                            <ExperienceIcon size={20} />
                            <span>{experienceBtnLabel}</span>
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}
