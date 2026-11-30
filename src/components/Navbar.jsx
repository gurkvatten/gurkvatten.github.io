import { useEffect, useRef, useState } from 'react';
import { FaBars, FaMoon, FaSun, FaTimes } from 'react-icons/fa';
import { content, DREAMS_OF_SPEED } from '../data/portfolio';

// eslint-disable-next-line react/prop-types
export default function Navbar({ lang, onToggleLang }) {
    const t = content[lang].nav;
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
        ['#skills', t.skills], ['#timeline', t.timeline],
        ['#news', t.news], ['#projekt', t.project],
    ];

    return (
        <header className="site-header" onKeyDown={(event) => {
            if (event.key === 'Escape' && menuOpen) {
                setMenuOpen(false);
                menuButton.current?.focus();
            }
        }}>
            <nav className="site-nav" aria-label={t.navigation}>
                <a className="site-brand" href="#hero" aria-label={t.home} onClick={() => setMenuOpen(false)}>JK<span>Portfolio</span></a>
                <ul id="site-links" className="site-links" data-open={menuOpen}>
                    <li><a href="#hero" aria-current="page" onClick={() => setMenuOpen(false)}>{t.home}</a></li>
                    <li><a href={DREAMS_OF_SPEED}>Dreams of Speed</a></li>
                    <li><a href="/garagiste/support/">{t.support}</a></li>
                    <li><a href="/garagiste/privacy/">{t.privacy}</a></li>
                </ul>
                <div className="site-tools">
                    <button className="site-control" onClick={toggleTheme} aria-label={t.themeAria} aria-pressed={dark}>{dark ? <FaSun /> : <FaMoon />}</button>
                    <button className="site-control" onClick={onToggleLang} aria-label={t.langAria}>{t.langLabel}</button>
                    <button className="site-control site-menu" ref={menuButton} onClick={() => setMenuOpen(!menuOpen)} aria-controls="site-links" aria-expanded={menuOpen} aria-label={menuOpen ? t.closeMenu : t.menuAria}>{menuOpen ? <FaTimes /> : <FaBars />}</button>
                </div>
            </nav>
            <nav className="section-nav" aria-label={t.sections}>
                {sections.map(([href, label]) => <a key={href} href={href}>{label}</a>)}
            </nav>
        </header>
    );
}
