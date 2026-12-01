/* eslint-disable react/prop-types */
import { useEffect, useRef, useState } from 'react';
import { DESKTOP_THEMES, THEME_BY_ID } from '../data/themes';
import { DesktopBrandIcon } from './DesktopIcons';

const menuCopy = {
    sv: {
        menuAria: 'Huvudmeny',
        brand: 'Johan Karlsson',
        file: 'Arkiv',
        pages: 'Sidor',
        appearance: 'Teman',
        lightGroup: 'Ljusa teman',
        darkGroup: 'Mörka teman',
        aboutPortfolio: 'Om denna portfolio…',
        openAll: 'Öppna alla fönster',
        resetDesktop: 'Återställ skrivbord',
        blog: 'Blogg',
        dos: 'Dreams of Speed',
        support: 'Garagiste-support',
        privacy: 'Integritetspolicy',
        location: 'Sverige',
        langTitle: 'Byt till engelska',
        themeTitle: 'Växla ljust/mörkt tema',
    },
    en: {
        menuAria: 'Main Menu',
        brand: 'Johan Karlsson',
        file: 'File',
        pages: 'Pages',
        appearance: 'Themes',
        lightGroup: 'Light Themes',
        darkGroup: 'Dark Themes',
        aboutPortfolio: 'About This Portfolio…',
        openAll: 'Open All Windows',
        resetDesktop: 'Reset Desktop',
        blog: 'Blog',
        dos: 'Dreams of Speed',
        support: 'Garagiste Support',
        privacy: 'Privacy Policy',
        location: 'Sweden',
        langTitle: 'Switch to Swedish',
        themeTitle: 'Toggle light/dark theme',
    },
};

function formatClock(date, lang) {
    const locale = lang === 'sv' ? 'sv-SE' : 'en-US';
    const dayStr = new Intl.DateTimeFormat(locale, {
        weekday: 'short',
        day: 'numeric',
        month: 'short',
    }).format(date);
    const timeStr = new Intl.DateTimeFormat(locale, {
        hour: '2-digit',
        minute: '2-digit',
        hour12: lang === 'en',
    }).format(date);
    return `${dayStr}  ${timeStr}`;
}

export default function DesktopMenuBar({
    lang,
    onToggleLang,
    themeId,
    onSelectTheme,
    onToggleDarkMode,
    windowItems,
    openWindowIds,
    onOpenWindow,
    onOpenAll,
    onResetDesktop,
    onOpenAbout,
}) {
    const [openMenu, setOpenMenu] = useState(null);
    const [now, setNow] = useState(() => new Date());
    const navRef = useRef(null);
    const t = menuCopy[lang];
    const blogHref = lang === 'en' ? '/blogg/en/' : '/blogg/';

    useEffect(() => {
        const timer = setInterval(() => setNow(new Date()), 15000);
        return () => clearInterval(timer);
    }, []);

    useEffect(() => {
        const handleOutside = (event) => {
            if (navRef.current && !navRef.current.contains(event.target)) {
                setOpenMenu(null);
            }
        };
        const handleKey = (event) => {
            if (event.key === 'Escape') setOpenMenu(null);
        };
        window.addEventListener('pointerdown', handleOutside);
        window.addEventListener('keydown', handleKey);
        return () => {
            window.removeEventListener('pointerdown', handleOutside);
            window.removeEventListener('keydown', handleKey);
        };
    }, []);

    const toggleMenu = (name) => setOpenMenu((prev) => (prev === name ? null : name));
    const hoverMenu = (name) => {
        if (openMenu && openMenu !== name) setOpenMenu(name);
    };

    const isDark = THEME_BY_ID[themeId]?.mode === 'dark';
    const lightThemes = DESKTOP_THEMES.filter((theme) => theme.mode === 'light');
    const darkThemes = DESKTOP_THEMES.filter((theme) => theme.mode === 'dark');

    return (
        <header className="desk-menubar" ref={navRef}>
            <nav className="desk-menubar-left" aria-label={t.menuAria}>
                <div className="desk-menu-group">
                    <button
                        type="button"
                        className={`desk-menu-trigger desk-menu-brand ${openMenu === 'brand' ? 'is-open' : ''}`}
                        onClick={() => toggleMenu('brand')}
                        onMouseEnter={() => hoverMenu('brand')}
                        aria-expanded={openMenu === 'brand'}
                    >
                        <DesktopBrandIcon size={16} />
                        <span>{t.brand}</span>
                    </button>
                    {openMenu === 'brand' && (
                        <div className="desk-dropdown" role="menu">
                            <button
                                type="button"
                                role="menuitem"
                                className="desk-dropdown-item"
                                onClick={() => {
                                    setOpenMenu(null);
                                    onOpenAbout();
                                }}
                            >
                                <span>{t.aboutPortfolio}</span>
                            </button>
                            <div className="desk-dropdown-sep" />
                            <button
                                type="button"
                                role="menuitem"
                                className="desk-dropdown-item"
                                onClick={() => {
                                    setOpenMenu(null);
                                    onOpenAll();
                                }}
                            >
                                <span>{t.openAll}</span>
                            </button>
                            <button
                                type="button"
                                role="menuitem"
                                className="desk-dropdown-item"
                                onClick={() => {
                                    setOpenMenu(null);
                                    onResetDesktop();
                                }}
                            >
                                <span>{t.resetDesktop}</span>
                            </button>
                        </div>
                    )}
                </div>

                <div className="desk-menu-group">
                    <button
                        type="button"
                        className={`desk-menu-trigger ${openMenu === 'file' ? 'is-open' : ''}`}
                        onClick={() => toggleMenu('file')}
                        onMouseEnter={() => hoverMenu('file')}
                        aria-expanded={openMenu === 'file'}
                    >
                        {t.file}
                    </button>
                    {openMenu === 'file' && (
                        <div className="desk-dropdown" role="menu">
                            {windowItems.map((item) => {
                                const isOpen = openWindowIds.includes(item.id);
                                return (
                                    <button
                                        key={item.id}
                                        type="button"
                                        role="menuitem"
                                        className="desk-dropdown-item"
                                        onClick={() => {
                                            setOpenMenu(null);
                                            onOpenWindow(item.id);
                                        }}
                                    >
                                        <span className="desk-dropdown-check">{isOpen ? '✓' : ''}</span>
                                        <span>{item.label}</span>
                                    </button>
                                );
                            })}
                        </div>
                    )}
                </div>

                <div className="desk-menu-group">
                    <button
                        type="button"
                        className={`desk-menu-trigger ${openMenu === 'pages' ? 'is-open' : ''}`}
                        onClick={() => toggleMenu('pages')}
                        onMouseEnter={() => hoverMenu('pages')}
                        aria-expanded={openMenu === 'pages'}
                    >
                        {t.pages}
                    </button>
                    {openMenu === 'pages' && (
                        <div className="desk-dropdown" role="menu">
                            <button
                                type="button"
                                className="desk-dropdown-item"
                                role="menuitem"
                                onClick={() => {
                                    setOpenMenu(null);
                                    onOpenWindow('news', null);
                                }}
                            >
                                <span className="desk-dropdown-check">{openWindowIds.includes('news') ? '✓' : ''}</span>
                                <span>{t.blog}</span>
                            </button>
                            <button
                                type="button"
                                className="desk-dropdown-item"
                                role="menuitem"
                                onClick={() => {
                                    setOpenMenu(null);
                                    onOpenWindow('dos');
                                }}
                            >
                                <span className="desk-dropdown-check">{openWindowIds.includes('dos') ? '✓' : ''}</span>
                                <span>{t.dos}</span>
                            </button>
                            <div className="desk-dropdown-sep" />
                            <button
                                type="button"
                                className="desk-dropdown-item"
                                role="menuitem"
                                onClick={() => {
                                    setOpenMenu(null);
                                    onOpenWindow('support');
                                }}
                            >
                                <span className="desk-dropdown-check">{openWindowIds.includes('support') ? '✓' : ''}</span>
                                <span>{t.support}</span>
                            </button>
                            <button
                                type="button"
                                className="desk-dropdown-item"
                                role="menuitem"
                                onClick={() => {
                                    setOpenMenu(null);
                                    onOpenWindow('privacy');
                                }}
                            >
                                <span className="desk-dropdown-check">{openWindowIds.includes('privacy') ? '✓' : ''}</span>
                                <span>{t.privacy}</span>
                            </button>
                            <div className="desk-dropdown-sep" />
                            <a className="desk-dropdown-item" role="menuitem" href={blogHref} onClick={() => setOpenMenu(null)}>
                                <span className="desk-dropdown-check" />
                                <span>{t.blog}</span>
                                <span className="desk-dropdown-hint">↗</span>
                            </a>
                        </div>
                    )}
                </div>

                <div className="desk-menu-group">
                    <button
                        type="button"
                        className={`desk-menu-trigger ${openMenu === 'appearance' ? 'is-open' : ''}`}
                        onClick={() => toggleMenu('appearance')}
                        onMouseEnter={() => hoverMenu('appearance')}
                        aria-expanded={openMenu === 'appearance'}
                    >
                        {t.appearance}
                    </button>
                    {openMenu === 'appearance' && (
                        <div className="desk-dropdown desk-dropdown-themes" role="menu">
                            <div className="desk-dropdown-label">{t.lightGroup}</div>
                            {lightThemes.map((theme) => (
                                <button
                                    key={theme.id}
                                    type="button"
                                    role="menuitem"
                                    className="desk-dropdown-item"
                                    onClick={() => {
                                        setOpenMenu(null);
                                        onSelectTheme(theme.id);
                                    }}
                                >
                                    <span className="desk-dropdown-check">{themeId === theme.id ? '✓' : ''}</span>
                                    <span
                                        className="desk-theme-swatch"
                                        style={{ background: theme.swatch }}
                                        aria-hidden="true"
                                    />
                                    <span>{theme.label[lang]}</span>
                                </button>
                            ))}
                            <div className="desk-dropdown-sep" />
                            <div className="desk-dropdown-label">{t.darkGroup}</div>
                            {darkThemes.map((theme) => (
                                <button
                                    key={theme.id}
                                    type="button"
                                    role="menuitem"
                                    className="desk-dropdown-item"
                                    onClick={() => {
                                        setOpenMenu(null);
                                        onSelectTheme(theme.id);
                                    }}
                                >
                                    <span className="desk-dropdown-check">{themeId === theme.id ? '✓' : ''}</span>
                                    <span
                                        className="desk-theme-swatch"
                                        style={{
                                            background: `linear-gradient(135deg, ${theme.swatch} 55%, ${theme.accentSwatch} 55%)`,
                                        }}
                                        aria-hidden="true"
                                    />
                                    <span>{theme.label[lang]}</span>
                                </button>
                            ))}
                        </div>
                    )}
                </div>
            </nav>

            <div className="desk-menubar-right">
                <button
                    type="button"
                    className="desk-menubar-pill"
                    onClick={onToggleDarkMode}
                    title={t.themeTitle}
                    aria-label={t.themeTitle}
                >
                    {isDark ? '☀' : '☾'}
                </button>
                <button
                    type="button"
                    className="desk-menubar-pill desk-lang-pill"
                    onClick={onToggleLang}
                    title={t.langTitle}
                    aria-label={t.langTitle}
                >
                    {lang === 'sv' ? 'EN' : 'SV'}
                </button>
                <span className="desk-menubar-divider" aria-hidden="true" />
                <span className="desk-menubar-meta">{t.location}</span>
                <span className="desk-menubar-divider desk-hide-sm" aria-hidden="true" />
                <time className="desk-menubar-clock">{formatClock(now, lang)}</time>
            </div>
        </header>
    );
}
