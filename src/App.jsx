import { useEffect, useRef, useState } from 'react';
import { content } from './data/portfolio';
import { DEFAULT_LIGHT_THEME, DESKTOP_THEMES } from './data/themes';
import ContactView from './views/ContactView';
import HeroView from './views/HeroView';
import JBoyView from './views/JBoyView';
import NewsView from './views/NewsView';
import PrivacyView from './views/PrivacyView';
import ProjectView from './views/ProjectView';
import SkillsView from './views/SkillsView';
import SupportView from './views/SupportView';
import TimelineView from './views/TimelineView';

const supplementarySections = [
    { id: 'support', label: { sv: 'Garagiste-support', en: 'Garagiste Support' }, View: SupportView },
    { id: 'privacy', label: { sv: 'Integritetspolicy', en: 'Privacy Policy' }, View: PrivacyView },
];

function revealSection(id) {
    const target = document.getElementById(id);
    if (target instanceof HTMLDetailsElement) target.open = true;
    return target;
}

// eslint-disable-next-line react/prop-types
function ThemePicker({ lang, themeId, onSelect }) {
    const picker = useRef(null);
    const label = lang === 'sv' ? 'Tema' : 'Theme';
    const groups = lang === 'sv' ? ['Ljusa teman', 'Mörka teman'] : ['Light themes', 'Dark themes'];

    useEffect(() => {
        function closeOutside(event) {
            if (!picker.current.contains(event.target)) picker.current.open = false;
        }

        document.addEventListener('pointerdown', closeOutside);
        document.addEventListener('focusin', closeOutside);
        return () => {
            document.removeEventListener('pointerdown', closeOutside);
            document.removeEventListener('focusin', closeOutside);
        };
    }, []);

    function closePicker() {
        picker.current.open = false;
        picker.current.querySelector('summary').focus();
    }

    return (
        <details ref={picker} className="theme-picker" onKeyDown={(event) => {
            if (event.key === 'Escape' && event.currentTarget.open) closePicker();
        }}>
            <summary className="desk-btn header-control">
                <span className="palette-swatch" data-palette={themeId} aria-hidden="true" />
                {label}
            </summary>
            <div className="theme-options">
                {['light', 'dark'].map((mode, index) => (
                    <fieldset key={mode}>
                        <legend>{groups[index]}</legend>
                        {DESKTOP_THEMES.filter((theme) => theme.mode === mode).map(({ id, label }) => (
                            <button key={id} type="button" className="theme-option" aria-pressed={id === themeId}
                                onClick={() => {
                                    onSelect(id);
                                    closePicker();
                                }}>
                                <span className="palette-swatch" data-palette={id} aria-hidden="true" />
                                <span>{label[lang]}</span>
                            </button>
                        ))}
                    </fieldset>
                ))}
            </div>
        </details>
    );
}

export default function App() {
    const [lang, setLang] = useState(() => localStorage.getItem('lang') === 'en' ? 'en' : 'sv');
    const [themeId, setThemeId] = useState(() => document.documentElement.dataset.portfolioTheme ?? DEFAULT_LIGHT_THEME);
    const isSwedish = lang === 'sv';
    const { hero, skills, gameBoyGame, footer } = content[lang];
    const navigation = [
        ['skills', skills.title],
        ['timeline', isSwedish ? 'Erfarenhet' : 'Experience'],
        ['projekt', 'Garagiste'],
        ['jboy', 'JBoy'],
        ['news', isSwedish ? 'Blogg' : 'Blog'],
        ['contact', isSwedish ? 'Kontakt' : 'Contact'],
    ];

    useEffect(() => {
        document.documentElement.lang = lang;
        localStorage.setItem('lang', lang);
    }, [lang]);

    useEffect(() => {
        function revealHash() {
            revealSection(window.location.hash.slice(1))?.scrollIntoView();
        }

        revealHash();
        window.addEventListener('hashchange', revealHash);
        return () => window.removeEventListener('hashchange', revealHash);
    }, []);

    function selectTheme(nextTheme) {
        window.applyPortfolioTheme(nextTheme);
        setThemeId(nextTheme);
    }

    return (
        <>
            <a className="skip-link" href="#main">{isSwedish ? 'Hoppa till innehållet' : 'Skip to content'}</a>
            <header className="portfolio-header">
                <div className="portfolio-header-inner">
                    <a className="portfolio-brand" href="#hero">
                        <span className="portfolio-brand-icon" aria-hidden="true">✱</span>
                        <span>Johan Karlsson</span>
                    </a>
                    <nav className="portfolio-nav" aria-label={isSwedish ? 'Huvudmeny' : 'Main navigation'}>
                        {navigation.map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}
                    </nav>
                    <div className="portfolio-controls">
                        <ThemePicker lang={lang} themeId={themeId} onSelect={selectTheme} />
                        <button className="desk-btn header-control" type="button"
                            onClick={() => setLang(isSwedish ? 'en' : 'sv')}
                            aria-label={isSwedish ? 'Byt till engelska' : 'Switch to Swedish'}>
                            {isSwedish ? 'EN' : 'SV'}
                        </button>
                    </div>
                </div>
            </header>

            <main id="main" className="portfolio-main" onClick={(event) => {
                const link = event.target.closest('a[href^="#"]');
                if (link) revealSection(link.hash.slice(1));
            }}>
                <section id="hero" aria-labelledby="hero-title">
                    <HeroView lang={lang} />
                </section>
                <section id="skills" className="portfolio-section" aria-labelledby="skills-title">
                    <SkillsView lang={lang} />
                </section>
                <section id="timeline" className="portfolio-section" aria-labelledby="timeline-title">
                    <TimelineView lang={lang} />
                </section>
                <section id="projekt" className="portfolio-section" aria-labelledby="project-title">
                    <ProjectView lang={lang} />
                </section>
                <section id="jboy" className="portfolio-section" aria-labelledby="jboy-title">
                    <JBoyView lang={lang} />
                </section>
                <section id="game-boy-game" className="portfolio-section" aria-labelledby="game-boy-game-title">
                    <div className="desk-pane-pad">
                        <div className="desk-project-title-row">
                            <span className="desk-tag">{gameBoyGame.status}</span>
                            <h2 id="game-boy-game-title" className="desk-section-title">{gameBoyGame.title}</h2>
                        </div>
                        <p className="desk-project-copy">{gameBoyGame.intro}</p>
                    </div>
                </section>
                <section id="news" className="portfolio-section" aria-labelledby="news-title">
                    <NewsView lang={lang} />
                </section>
                <section id="contact" className="portfolio-section" aria-labelledby="contact-title">
                    <ContactView lang={lang} />
                </section>
                <div className="portfolio-more">
                    {supplementarySections.map(({ id, label, View }) => (
                        <details key={id} id={id} className="portfolio-extra">
                            <summary>{label[lang]}</summary>
                            <View lang={lang} />
                        </details>
                    ))}
                </div>
            </main>
            <footer className="portfolio-footer">
                <div className="portfolio-footer-inner">
                    <div>
                        <a className="portfolio-brand" href="#hero">
                            <span className="portfolio-brand-icon" aria-hidden="true">✱</span> Johan Karlsson
                        </a>
                        <p>{footer.copyright}</p>
                        <details className="portfolio-about">
                            <summary>{isSwedish ? 'Om denna portfolio' : 'About this portfolio'}</summary>
                            <p>React · Vite · Tailwind CSS</p>
                        </details>
                    </div>
                    <span className="portfolio-location">{hero.titleRole} · {isSwedish ? 'Sverige' : 'Sweden'}</span>
                </div>
            </footer>
        </>
    );
}
