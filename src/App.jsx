import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import posts from 'virtual:blog-posts';
import AboutDialog from './components/AboutDialog';
import DesktopDock from './components/DesktopDock';
import {
    ContactIcon,
    ExperienceIcon,
    FolderIcon,
    NewsIcon,
    PrivacyIcon,
    RacingDiskIcon,
    SkillsIcon,
    SupportIcon,
    WelcomeIcon,
} from './components/DesktopIcons';
import DesktopMenuBar from './components/DesktopMenuBar';
import DesktopWidgets from './components/DesktopWidgets';
import DesktopWindow from './components/DesktopWindow';
import { content, skillCategories } from './data/portfolio';
import {
    DEFAULT_DARK_THEME,
    DEFAULT_LIGHT_THEME,
    THEME_BY_ID,
} from './data/themes';
import ContactView from './views/ContactView';
import DosView from './views/DosView';
import HeroView from './views/HeroView';
import NewsView from './views/NewsView';
import PrivacyView from './views/PrivacyView';
import ProjectView from './views/ProjectView';
import SkillsView from './views/SkillsView';
import SupportView from './views/SupportView';
import TimelineView from './views/TimelineView';

const MOBILE_BREAKPOINT = 1024;
const PRIMARY_ICON_IDS = ['hero', 'projekt', 'skills', 'timeline', 'news', 'contact'];
const ALL_WINDOW_IDS = ['hero', 'projekt', 'skills', 'timeline', 'news', 'dos', 'support', 'privacy', 'contact'];

function getInitialThemeId() {
    const saved = localStorage.getItem('portfolio-theme');
    if (saved && THEME_BY_ID[saved]) {
        return saved;
    }
    if (document.documentElement.dataset.theme === 'neo-dark') {
        return DEFAULT_DARK_THEME;
    }
    return DEFAULT_LIGHT_THEME;
}

function getDefaultWindowState(viewportWidth) {
    const safeWidth = Math.max(900, viewportWidth || 1280);
    const heroWidth = Math.min(680, Math.max(560, safeWidth - 490));
    const heroX = safeWidth >= 1360 ? 156 : 132;

    return {
        hero: {
            open: true,
            collapsed: false,
            zoomed: false,
            zIndex: 21,
            width: heroWidth,
            position: { x: heroX, y: 68 },
        },
        projekt: {
            open: false,
            collapsed: false,
            zoomed: false,
            zIndex: 20,
            width: Math.min(820, safeWidth - 180),
            position: { x: heroX + 42, y: 52 },
        },
        skills: {
            open: false,
            collapsed: false,
            zoomed: false,
            zIndex: 20,
            width: 620,
            position: { x: heroX + 76, y: 88 },
        },
        timeline: {
            open: false,
            collapsed: false,
            zoomed: false,
            zIndex: 20,
            width: 680,
            position: { x: heroX + 108, y: 112 },
        },
        news: {
            open: false,
            collapsed: false,
            zoomed: false,
            zIndex: 20,
            width: 740,
            position: { x: heroX + 60, y: 82 },
        },
        dos: {
            open: false,
            collapsed: false,
            zoomed: false,
            zIndex: 20,
            width: 720,
            position: { x: heroX + 86, y: 64 },
        },
        support: {
            open: false,
            collapsed: false,
            zoomed: false,
            zIndex: 20,
            width: 660,
            position: { x: heroX + 114, y: 78 },
        },
        privacy: {
            open: false,
            collapsed: false,
            zoomed: false,
            zIndex: 20,
            width: 680,
            position: { x: heroX + 132, y: 60 },
        },
        contact: {
            open: false,
            collapsed: false,
            zoomed: false,
            zIndex: 20,
            width: 520,
            position: { x: heroX + 140, y: 126 },
        },
    };
}

export default function App() {
    const [lang, setLang] = useState(() => (localStorage.getItem('lang') === 'en' ? 'en' : 'sv'));
    const [themeId, setThemeId] = useState(getInitialThemeId);
    const lastLightThemeRef = useRef(
        THEME_BY_ID[getInitialThemeId()]?.mode === 'light' ? getInitialThemeId() : DEFAULT_LIGHT_THEME,
    );
    const lastDarkThemeRef = useRef(
        THEME_BY_ID[getInitialThemeId()]?.mode === 'dark' ? getInitialThemeId() : DEFAULT_DARK_THEME,
    );
    const [isMobile, setIsMobile] = useState(() => window.innerWidth < MOBILE_BREAKPOINT);
    const [windows, setWindows] = useState(() => getDefaultWindowState(window.innerWidth));
    const [selectedIcon, setSelectedIcon] = useState(null);
    const [activeBlogSlug, setActiveBlogSlug] = useState(null);
    const [dismissedWidgets, setDismissedWidgets] = useState({ project: false, news: false });
    const [aboutOpen, setAboutOpen] = useState(false);
    const [mobileCollapsed, setMobileCollapsed] = useState({ support: true, privacy: true });
    const topZRef = useRef(25);

    useEffect(() => {
        document.documentElement.lang = lang;
        localStorage.setItem('lang', lang);
    }, [lang]);

    useEffect(() => {
        const theme = THEME_BY_ID[themeId] ?? THEME_BY_ID[DEFAULT_LIGHT_THEME];
        const nextMode = theme.mode === 'dark' ? 'neo-dark' : 'neo-light';
        if (theme.mode === 'dark') {
            lastDarkThemeRef.current = theme.id;
            localStorage.setItem('portfolio-last-dark', theme.id);
        } else {
            lastLightThemeRef.current = theme.id;
            localStorage.setItem('portfolio-last-light', theme.id);
        }
        document.documentElement.dataset.theme = nextMode;
        document.documentElement.dataset.portfolioTheme = theme.id;
        localStorage.setItem('theme', nextMode);
        localStorage.setItem('portfolio-theme', theme.id);
    }, [themeId]);

    useEffect(() => {
        const updateLanguage = (event) => {
            if (event.detail === 'en' || event.detail === 'sv') setLang(event.detail);
        };
        window.addEventListener('portfolio-language-change', updateLanguage);
        return () => window.removeEventListener('portfolio-language-change', updateLanguage);
    }, []);

    useEffect(() => {
        const handleResize = () => setIsMobile(window.innerWidth < MOBILE_BREAKPOINT);
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    const handleToggleDarkMode = useCallback(() => {
        setThemeId((prev) => {
            const current = THEME_BY_ID[prev];
            return current?.mode === 'dark' ? lastLightThemeRef.current : lastDarkThemeRef.current;
        });
    }, []);

    const openWindow = useCallback((id, slug) => {
        if (id === 'news' && slug !== undefined) {
            setActiveBlogSlug(slug);
        }
        if (window.innerWidth < MOBILE_BREAKPOINT) {
            setMobileCollapsed((prev) => ({ ...prev, [id]: false }));
            requestAnimationFrame(() => {
                const el = document.getElementById(id);
                el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
            });
            return;
        }
        topZRef.current += 1;
        const nextZ = topZRef.current;
        setWindows((prev) => {
            if (!prev[id]) return prev;
            return {
                ...prev,
                [id]: {
                    ...prev[id],
                    open: true,
                    collapsed: false,
                    zIndex: nextZ,
                },
            };
        });
    }, []);

    const focusWindow = useCallback((id) => {
        topZRef.current += 1;
        const nextZ = topZRef.current;
        setWindows((prev) => {
            if (!prev[id]) return prev;
            return {
                ...prev,
                [id]: { ...prev[id], zIndex: nextZ },
            };
        });
    }, []);

    const closeWindow = useCallback((id) => {
        setWindows((prev) => ({
            ...prev,
            [id]: { ...prev[id], open: false, zoomed: false, collapsed: false },
        }));
    }, []);

    const toggleCollapse = useCallback((id) => {
        if (window.innerWidth < MOBILE_BREAKPOINT) {
            setMobileCollapsed((prev) => ({ ...prev, [id]: !prev[id] }));
            return;
        }
        setWindows((prev) => ({
            ...prev,
            [id]: { ...prev[id], collapsed: !prev[id].collapsed, zoomed: false },
        }));
    }, []);

    const toggleZoom = useCallback((id) => {
        topZRef.current += 1;
        const nextZ = topZRef.current;
        setWindows((prev) => ({
            ...prev,
            [id]: {
                ...prev[id],
                zoomed: !prev[id].zoomed,
                collapsed: false,
                zIndex: nextZ,
            },
        }));
    }, []);

    const moveWindow = useCallback((id, position) => {
        setWindows((prev) => ({
            ...prev,
            [id]: { ...prev[id], position },
        }));
    }, []);

    const openAllWindows = useCallback(() => {
        const defaults = getDefaultWindowState(window.innerWidth);
        let z = topZRef.current;
        const next = {};
        for (const key of Object.keys(defaults)) {
            z += 1;
            next[key] = { ...defaults[key], open: true, zIndex: z };
        }
        topZRef.current = z;
        setWindows(next);
        setMobileCollapsed({});
    }, []);

    const resetDesktop = useCallback(() => {
        topZRef.current = 25;
        setWindows(getDefaultWindowState(window.innerWidth));
        setDismissedWidgets({ project: false, news: false });
        setSelectedIcon(null);
        setActiveBlogSlug(null);
        setMobileCollapsed({ support: true, privacy: true });
    }, []);

    useEffect(() => {
        const handleHash = () => {
            const hash = window.location.hash.slice(1);
            if (ALL_WINDOW_IDS.includes(hash)) {
                openWindow(hash);
            }
        };
        handleHash();
        window.addEventListener('hashchange', handleHash);
        return () => window.removeEventListener('hashchange', handleHash);
    }, [openWindow]);

    const allWindowItems = useMemo(() => {
        const sv = lang === 'sv';
        const totalSkills = Object.values(skillCategories).reduce((sum, cat) => sum + cat.items.length, 0);
        const totalPosts = (posts[lang] ?? []).length;
        const activePost = activeBlogSlug
            ? (posts[lang] ?? []).find((p) => p.slug === activeBlogSlug)
            : null;

        return [
            {
                id: 'hero',
                label: sv ? 'Välkommen' : 'Welcome',
                title: sv ? 'Välkommen till min portfolio' : 'Welcome to my portfolio',
                Icon: WelcomeIcon,
                statusBar: sv ? 'Johan Karlsson · Utvecklare' : 'Johan Karlsson · Developer',
            },
            {
                id: 'projekt',
                label: 'Garagiste',
                title: 'Garagiste Racing Manager',
                Icon: FolderIcon,
                statusBar: 'v2.1 · App Store & Android',
            },
            {
                id: 'skills',
                label: sv ? 'Färdigheter' : 'Skills',
                title: content[lang].skills.title,
                Icon: SkillsIcon,
                statusBar: sv
                    ? `4 kategorier · ${totalSkills} tekniker`
                    : `4 categories · ${totalSkills} technologies`,
            },
            {
                id: 'timeline',
                label: sv ? 'Erfarenhet' : 'Experience',
                title: content[lang].timeline.title,
                Icon: ExperienceIcon,
                statusBar: sv
                    ? `${content.sv.timeline.items.length} poster · 2022 – Idag`
                    : `${content.en.timeline.items.length} items · 2022 – Present`,
            },
            {
                id: 'news',
                label: sv ? 'Blogg & Nyheter' : 'Blog & News',
                title: activePost
                    ? activePost.title
                    : `${content[lang].news.titleLead} ${content[lang].news.titleHighlight}`,
                Icon: NewsIcon,
                statusBar: activePost
                    ? `${activePost.label} · Johan Karlsson`
                    : sv
                        ? `${totalPosts} blogginlägg`
                        : `${totalPosts} blog posts`,
            },
            {
                id: 'dos',
                label: 'Dreams of Speed',
                title: 'Dreams of Speed — Coming Soon',
                Icon: RacingDiskIcon,
                statusBar: 'DS // 001 · © 2026 Johan Karlsson',
            },
            {
                id: 'support',
                label: sv ? 'Support' : 'Support',
                title: 'Garagiste – Support',
                Icon: SupportIcon,
                statusBar: '© 2025 Johan Karlsson · Garagiste',
            },
            {
                id: 'privacy',
                label: sv ? 'Integritet' : 'Privacy',
                title: 'Garagiste – Privacy Policy',
                Icon: PrivacyIcon,
                statusBar: 'Last updated: October 21, 2026',
            },
            {
                id: 'contact',
                label: sv ? 'Kontakt' : 'Contact',
                title: sv ? 'Kontakt & Länkar' : 'Contact & Links',
                Icon: ContactIcon,
                statusBar: content[lang].footer.copyright,
            },
        ];
    }, [lang, activeBlogSlug]);

    const primaryWindowItems = useMemo(
        () => allWindowItems.filter((item) => PRIMARY_ICON_IDS.includes(item.id)),
        [allWindowItems],
    );

    const openWindowIds = useMemo(
        () => Object.entries(windows).filter(([, state]) => state.open).map(([id]) => id),
        [windows],
    );

    const activeWindowId = useMemo(() => {
        let bestId = null;
        let bestZ = -1;
        for (const [id, state] of Object.entries(windows)) {
            if (state.open && state.zIndex > bestZ) {
                bestZ = state.zIndex;
                bestId = id;
            }
        }
        return bestId;
    }, [windows]);

    const renderWindowBody = (id) => {
        switch (id) {
            case 'hero':
                return <HeroView lang={lang} isMobile={isMobile} onOpenWindow={openWindow} />;
            case 'projekt':
                return <ProjectView lang={lang} onOpenWindow={openWindow} />;
            case 'skills':
                return <SkillsView lang={lang} />;
            case 'timeline':
                return <TimelineView lang={lang} />;
            case 'news':
                return (
                    <NewsView
                        lang={lang}
                        activeSlug={activeBlogSlug}
                        onSelectSlug={setActiveBlogSlug}
                    />
                );
            case 'dos':
                return <DosView lang={lang} onOpenWindow={openWindow} />;
            case 'support':
                return <SupportView lang={lang} onOpenWindow={openWindow} />;
            case 'privacy':
                return <PrivacyView lang={lang} onOpenWindow={openWindow} />;
            case 'contact':
                return <ContactView lang={lang} onOpenWindow={openWindow} />;
            default:
                return null;
        }
    };

    const windowActionLabels = lang === 'sv'
        ? { close: 'Stäng fönster', zoom: 'Maximera fönster', collapse: 'Fäll ihop fönster' }
        : { close: 'Close window', zoom: 'Zoom window', collapse: 'Collapse window' };

    return (
        <div
            className={`desk-root theme-${themeId} ${isMobile ? 'is-mobile-layout' : 'is-desktop-layout'}`}
            onPointerDown={(e) => {
                if (e.target === e.currentTarget) setSelectedIcon(null);
            }}
        >
            <DesktopMenuBar
                lang={lang}
                onToggleLang={() => setLang((prev) => (prev === 'sv' ? 'en' : 'sv'))}
                themeId={themeId}
                onSelectTheme={setThemeId}
                onToggleDarkMode={handleToggleDarkMode}
                windowItems={primaryWindowItems}
                openWindowIds={openWindowIds}
                onOpenWindow={openWindow}
                onOpenAll={openAllWindows}
                onResetDesktop={resetDesktop}
                onOpenAbout={() => setAboutOpen(true)}
            />

            <main className="desk-workspace">
                <nav
                    className="desk-desktop-icons"
                    aria-label={lang === 'sv' ? 'Skrivbordsikoner' : 'Desktop Icons'}
                >
                    {primaryWindowItems.map(({ id, label, Icon }) => (
                        <button
                            key={id}
                            type="button"
                            className={`desk-desktop-icon ${selectedIcon === id ? 'is-selected' : ''} ${!isMobile && activeWindowId === id ? 'is-focused-app' : ''}`}
                            onClick={() => {
                                setSelectedIcon(id);
                                openWindow(id, id === 'news' ? null : undefined);
                            }}
                        >
                            <span className="desk-desktop-icon-art">
                                <Icon size={isMobile ? 36 : 44} />
                            </span>
                            <span className="desk-desktop-icon-label">{label}</span>
                        </button>
                    ))}
                </nav>

                {!isMobile && (
                    <DesktopWidgets
                        lang={lang}
                        dismissed={dismissedWidgets}
                        onDismiss={(key) => setDismissedWidgets((prev) => ({ ...prev, [key]: true }))}
                        onOpenProject={() => openWindow('projekt')}
                        onOpenNews={() => openWindow('news', null)}
                        onOpenPost={(slug) => openWindow('news', slug)}
                    />
                )}

                <div className="desk-windows-layer">
                    {allWindowItems.map(({ id, title, Icon, statusBar }) => {
                        const state = windows[id];
                        if (!isMobile && !state.open) return null;

                        return (
                            <DesktopWindow
                                key={id}
                                id={id}
                                title={title}
                                icon={<Icon size={16} />}
                                isActive={isMobile || activeWindowId === id}
                                isCollapsed={isMobile ? Boolean(mobileCollapsed[id]) : state.collapsed}
                                isZoomed={!isMobile && state.zoomed}
                                position={state.position}
                                width={state.width}
                                zIndex={state.zIndex}
                                onFocus={() => !isMobile && focusWindow(id)}
                                onClose={!isMobile ? () => closeWindow(id) : undefined}
                                onToggleCollapse={() => toggleCollapse(id)}
                                onToggleZoom={!isMobile ? () => toggleZoom(id) : undefined}
                                onMove={(pos) => moveWindow(id, pos)}
                                statusBar={statusBar}
                                isMobile={isMobile}
                                closeLabel={windowActionLabels.close}
                                zoomLabel={windowActionLabels.zoom}
                                collapseLabel={windowActionLabels.collapse}
                            >
                                {renderWindowBody(id)}
                            </DesktopWindow>
                        );
                    })}
                </div>
            </main>

            {!isMobile && (
                <DesktopDock
                    lang={lang}
                    windowItems={primaryWindowItems}
                    openWindowIds={openWindowIds}
                    activeWindowId={activeWindowId}
                    onOpenWindow={openWindow}
                    onOpenAbout={() => setAboutOpen(true)}
                />
            )}

            {aboutOpen && <AboutDialog lang={lang} onClose={() => setAboutOpen(false)} />}
        </div>
    );
}
