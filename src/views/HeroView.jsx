/* eslint-disable react/prop-types */
import { FaEnvelope, FaGithub, FaLinkedin } from 'react-icons/fa';
import { content, EMAIL, GITHUB, LINKEDIN, profilBild } from '../data/portfolio';

export default function HeroView({ lang }) {
    const t = content[lang].hero;
    const projectLabel = lang === 'sv' ? 'Utforska Garagiste' : 'Explore Garagiste';
    const experienceLabel = lang === 'sv' ? 'Färdigheter & erfarenhet' : 'Skills & experience';

    return (
        <div className="hero-panel">
            <div className="hero-main">
                <div className="hero-copy">
                    <p className="hero-role">{t.titleRole} <span aria-hidden="true">✦</span></p>
                    <h1 id="hero-title" className="hero-title">
                        <span>{t.firstName}</span>{' '}<span>{t.lastName}</span>
                    </h1>
                    <p className="hero-body">{t.body}</p>
                    <div className="action-row">
                        <a href={EMAIL} className="desk-btn desk-btn-primary"><FaEnvelope /> {t.ctaContact}</a>
                        <a href={GITHUB} target="_blank" rel="noopener noreferrer" className="desk-btn"><FaGithub /> {t.ctaGithub}</a>
                        <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" className="desk-btn"><FaLinkedin /> {t.ctaLinkedin}</a>
                    </div>
                </div>
                <div className="hero-art">
                    <div className="hero-portrait">
                        <img src={profilBild} alt="Johan Karlsson" fetchPriority="high" />
                    </div>
                    <span className="hero-spark" aria-hidden="true">✳</span>
                    <p className="hero-availability"><span aria-hidden="true" />{t.available}</p>
                </div>
            </div>
            <div className="hero-strip">
                <div className="hero-tech" aria-label={lang === 'sv' ? 'Tekniker' : 'Technologies'}>
                    <span>Java</span><span aria-hidden="true">✦</span>
                    <span>Swift</span><span aria-hidden="true">✦</span>
                    <span>Kotlin</span>
                </div>
                <div className="hero-section-links">
                    <a href="#skills">{experienceLabel}</a>
                    <a href="#projekt">{projectLabel}</a>
                </div>
            </div>
        </div>
    );
}
