import { useEffect, useRef, useState } from 'react';
import { FaBars, FaMoon, FaSun, FaTimes } from 'react-icons/fa';
import { content, DREAMS_OF_SPEED } from '../data/portfolio';

// eslint-disable-next-line react/prop-types
export default function Navbar({ lang, onToggleLang }) {
    const labels = content[lang].nav;
    const [dark, setDark] = useState(() => document.documentElement.dataset.theme === 'neo-dark');
    const [menuOpen, setMenuOpen] = useState(false);
    const menuButton = useRef(null);

    useEffect(() => {
        document.documentElement.dataset.theme = dark ? 'neo-dark' : 'neo-light';
    }, [dark]);

    const toggleTheme = () => {
        localStorage.setItem('theme', dark ? 'neo-light' : 'neo-dark');
        setDark(!dark);
    };

    const sections = [
        ['#skills', labels.skills], ['#timeline', labels.timeline],
        ['#news', labels.news], ['#projekt', labels.project],
    ];

    const closeMenu = () => setMenuOpen(false);

    const handleKeyDown = (event) => {
        if (event.key === 'Escape' && menuOpen) {
            closeMenu();
            menuButton.current?.focus();
        }
    };

    return (
        <header className="site-header" onKeyDown={handleKeyDown}>
            <nav className="site-nav" aria-label={labels.navigation}>
                <a className="site-brand" href="#hero" aria-label={labels.home} onClick={closeMenu}>
                    JK<span>Portfolio</span>
                </a>
                <ul id="site-links" className="site-links" data-open={menuOpen}>
                    <li><a href="#hero" aria-current="page" onClick={closeMenu}>{labels.home}</a></li>
                    <li><a href={lang === 'sv' ? '/blogg/' : '/blogg/en/'}>{labels.blog}</a></li>
                    <li><a href={DREAMS_OF_SPEED}>Dreams of Speed</a></li>
                    <li><a href="/garagiste/support/">{labels.support}</a></li>
                    <li><a href="/garagiste/privacy/">{labels.privacy}</a></li>
                </ul>
                <div className="site-tools">
                    <button className="site-control" onClick={toggleTheme} aria-label={labels.themeAria} aria-pressed={dark}>
                        {dark ? <FaSun /> : <FaMoon />}
                    </button>
                    <button className="site-control" onClick={onToggleLang} aria-label={labels.langAria}>
                        {labels.langLabel}
                    </button>
                    <button
                        className="site-control site-menu"
                        ref={menuButton}
                        onClick={() => setMenuOpen(!menuOpen)}
                        aria-controls="site-links"
                        aria-expanded={menuOpen}
                        aria-label={menuOpen ? labels.closeMenu : labels.menuAria}
                    >
                        {menuOpen ? <FaTimes /> : <FaBars />}
                    </button>
                </div>
            </nav>
            <nav className="section-nav" aria-label={labels.sections}>
                {sections.map(([href, label]) => <a key={href} href={href}>{label}</a>)}
            </nav>
        </header>
    );
}
