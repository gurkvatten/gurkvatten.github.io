const THEMES = [
    { id: 'classic-blue', mode: 'light', swatch: '#667aa4', accent: '#3b5ba9', label: { sv: 'Klassisk Blå', en: 'Classic Blue' } },
    { id: 'sunny-retro', mode: 'light', swatch: '#edd879', accent: '#2f4b8f', label: { sv: 'Solig Retro', en: 'Sunny Retro' } },
    { id: 'seafoam', mode: 'light', swatch: '#467d84', accent: '#246b73', label: { sv: 'Havsgrön', en: 'Seafoam' } },
    { id: 'sage', mode: 'light', swatch: '#73937e', accent: '#2e6846', label: { sv: 'Salvia', en: 'Sage' } },
    { id: 'terracotta', mode: 'light', swatch: '#c97b63', accent: '#9c3b2e', label: { sv: 'Terrakotta', en: 'Terracotta' } },
    { id: 'lavender', mode: 'light', swatch: '#8c82b8', accent: '#56489a', label: { sv: 'Lavendel', en: 'Lavender' } },
    { id: 'graphite-dark', mode: 'dark', swatch: '#272d3a', accent: '#6b8ee8', label: { sv: 'Grafit Mörk', en: 'Graphite Dark' } },
    { id: 'midnight-amber', mode: 'dark', swatch: '#252129', accent: '#d99a32', label: { sv: 'Midnatt & Bärnsten', en: 'Midnight Amber' } },
    { id: 'terminal-green', mode: 'dark', swatch: '#192622', accent: '#34c77b', label: { sv: 'Terminal Grön', en: 'Terminal Green' } },
];

const translations = {
    sv: {
        menuAria: 'Huvudmeny',
        brand: 'Johan Karlsson',
        portfolio: 'Portfolio',
        pages: 'Sidor',
        themes: 'Teman',
        lightGroup: 'Ljusa teman',
        darkGroup: 'Mörka teman',
        home: 'Skrivbord / Hem',
        project: 'Garagiste',
        skills: 'Färdigheter',
        timeline: 'Erfarenhet',
        news: 'Nyheter',
        contact: 'Kontakt',
        blog: 'Blogg',
        dos: 'Dreams of Speed',
        support: 'Garagiste-support',
        privacy: 'Integritetspolicy',
        location: 'Sverige',
        themeTitle: 'Växla ljust/mörkt tema',
        languageTitle: 'Byt till engelska',
    },
    en: {
        menuAria: 'Main Menu',
        brand: 'Johan Karlsson',
        portfolio: 'Portfolio',
        pages: 'Pages',
        themes: 'Themes',
        lightGroup: 'Light Themes',
        darkGroup: 'Dark Themes',
        home: 'Desktop / Home',
        project: 'Garagiste',
        skills: 'Skills',
        timeline: 'Experience',
        news: 'News',
        contact: 'Contact',
        blog: 'Blog',
        dos: 'Dreams of Speed',
        support: 'Garagiste Support',
        privacy: 'Privacy Policy',
        location: 'Sweden',
        themeTitle: 'Toggle light/dark theme',
        languageTitle: 'Switch to Swedish',
    },
};

const BRAND_SVG = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <rect x="2" y="2" width="20" height="20" rx="4" fill="#4E66A6" stroke="#18181B" stroke-width="1.75" />
    <rect x="5" y="5" width="14" height="9" rx="1.5" fill="#B8D4FF" stroke="#18181B" stroke-width="1.5" />
    <circle cx="9.5" cy="9.2" r="1.1" fill="#18181B" />
    <circle cx="14.5" cy="9.2" r="1.1" fill="#18181B" />
    <path d="M9.5 11.7c.9.9 4.1.9 5 0" stroke="#18181B" stroke-width="1.4" stroke-linecap="round" />
    <rect x="7" y="16.5" width="6" height="2" rx="1" fill="#E5E7EB" />
    <circle cx="16.8" cy="17.5" r="1.1" fill="#52C41A" />
</svg>`;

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

class PortfolioHeader extends HTMLElement {
    connectedCallback() {
        this.path = location.pathname.replace(/index\.html$/, '').replace(/\/?$/, '/');
        this.isHome = this.path === '/';
        this.isBlog = this.path.startsWith('/blogg/');
        this.language = this.isBlog
            ? (this.path.startsWith('/blogg/en/') ? 'en' : 'sv')
            : (localStorage.getItem('lang') === 'en' ? 'en' : 'sv');
        this.openMenu = null;
        this.handleOutside = (event) => {
            if (!this.contains(event.target) && this.openMenu) {
                this.setOpenMenu(null);
            }
        };
        this.handleKey = (event) => {
            if (event.key === 'Escape' && this.openMenu) {
                this.setOpenMenu(null);
            }
        };
        window.addEventListener('pointerdown', this.handleOutside);
        window.addEventListener('keydown', this.handleKey);
        this.clockTimer = window.setInterval(() => this.updateClock(), 15000);
        this.render();
    }

    disconnectedCallback() {
        window.removeEventListener('pointerdown', this.handleOutside);
        window.removeEventListener('keydown', this.handleKey);
        if (this.clockTimer) window.clearInterval(this.clockTimer);
    }

    getCurrentThemeId() {
        return document.documentElement.dataset.portfolioTheme
            || localStorage.getItem('portfolio-theme')
            || (document.documentElement.dataset.theme === 'neo-dark' ? 'graphite-dark' : 'classic-blue');
    }

    applyTheme(themeId) {
        if (typeof window.applyPortfolioTheme === 'function') {
            window.applyPortfolioTheme(themeId);
        } else {
            const theme = THEMES.find((t) => t.id === themeId) || THEMES[0];
            const mode = theme.mode === 'dark' ? 'neo-dark' : 'neo-light';
            document.documentElement.dataset.theme = mode;
            document.documentElement.dataset.portfolioTheme = theme.id;
            localStorage.setItem('theme', mode);
            localStorage.setItem('portfolio-theme', theme.id);
        }
        this.updateThemeControls();
    }

    setOpenMenu(name) {
        this.openMenu = name;
        this.querySelectorAll('[data-menu-trigger]').forEach((btn) => {
            const isOpen = btn.dataset.menuTrigger === name;
            btn.setAttribute('aria-expanded', String(isOpen));
        });
        this.querySelectorAll('[data-menu-panel]').forEach((panel) => {
            panel.hidden = panel.dataset.menuPanel !== name;
        });
    }

    updateClock() {
        const el = this.querySelector('[data-clock]');
        if (el) el.textContent = formatClock(new Date(), this.language);
    }

    updateThemeControls() {
        const currentId = this.getCurrentThemeId();
        const isDark = document.documentElement.dataset.theme === 'neo-dark';
        const toggleBtn = this.querySelector('[data-theme-toggle]');
        if (toggleBtn) {
            toggleBtn.textContent = isDark ? '☀' : '☾';
            toggleBtn.setAttribute('aria-pressed', String(isDark));
        }
        this.querySelectorAll('[data-theme-pick]').forEach((item) => {
            const check = item.querySelector('.sub-dropdown-check');
            if (check) check.textContent = item.dataset.themePick === currentId ? '✓' : '';
        });
    }

    render() {
        this.lang = this.language;
        const t = translations[this.language];
        const blogPath = this.language === 'en' ? '/blogg/en/' : '/blogg/';
        const currentId = this.getCurrentThemeId();
        const lightThemes = THEMES.filter((item) => item.mode === 'light');
        const darkThemes = THEMES.filter((item) => item.mode === 'dark');

        const portfolioLinks = [
            ['/#hero', t.home],
            ['/#projekt', t.project],
            ['/#skills', t.skills],
            ['/#timeline', t.timeline],
            ['/#news', t.news],
            ['/#contact', t.contact],
        ];

        const pageLinks = [
            [blogPath, t.blog, this.isBlog ? 'page' : ''],
            ['/dos/', t.dos, this.path === '/dos/' ? 'page' : ''],
            ['/garagiste/support/', t.support, this.path === '/garagiste/support/' ? 'page' : ''],
            ['/garagiste/privacy/', t.privacy, this.path === '/garagiste/privacy/' ? 'page' : ''],
        ];

        const renderThemeBtn = (item) => {
            const swatchBg = item.mode === 'dark'
                ? `linear-gradient(135deg, ${item.swatch} 55%, ${item.accent} 55%)`
                : item.swatch;
            return `<button type="button" role="menuitem" class="sub-dropdown-item" data-theme-pick="${item.id}">
                <span class="sub-dropdown-check">${currentId === item.id ? '✓' : ''}</span>
                <span class="sub-theme-swatch" style="background:${swatchBg}" aria-hidden="true"></span>
                <span>${item.label[this.language]}</span>
            </button>`;
        };

        this.innerHTML = `
            <div class="sub-menubar">
                <nav class="sub-menubar-left" aria-label="${t.menuAria}">
                    <a class="sub-menu-trigger sub-menu-brand" href="/">${BRAND_SVG}<span>${t.brand}</span></a>

                    <div class="sub-menu-group">
                        <button type="button" class="sub-menu-trigger" data-menu-trigger="portfolio" aria-expanded="false">${t.portfolio}</button>
                        <div class="sub-dropdown" data-menu-panel="portfolio" role="menu" hidden>
                            ${portfolioLinks.map(([href, label]) => `<a class="sub-dropdown-item" role="menuitem" href="${href}"><span>${label}</span></a>`).join('')}
                        </div>
                    </div>

                    <div class="sub-menu-group">
                        <button type="button" class="sub-menu-trigger" data-menu-trigger="pages" aria-expanded="false">${t.pages}</button>
                        <div class="sub-dropdown" data-menu-panel="pages" role="menu" hidden>
                            ${pageLinks.map(([href, label, current]) => `<a class="sub-dropdown-item" role="menuitem" href="${href}"${current ? ` aria-current="${current}"` : ''}><span>${label}</span></a>`).join('')}
                        </div>
                    </div>

                    <div class="sub-menu-group">
                        <button type="button" class="sub-menu-trigger" data-menu-trigger="themes" aria-expanded="false">${t.themes}</button>
                        <div class="sub-dropdown" data-menu-panel="themes" role="menu" hidden>
                            <div class="sub-dropdown-label">${t.lightGroup}</div>
                            ${lightThemes.map(renderThemeBtn).join('')}
                            <div class="sub-dropdown-sep"></div>
                            <div class="sub-dropdown-label">${t.darkGroup}</div>
                            ${darkThemes.map(renderThemeBtn).join('')}
                        </div>
                    </div>
                </nav>

                <div class="sub-menubar-right">
                    <button type="button" class="sub-menubar-pill" data-theme-toggle aria-label="${t.themeTitle}" title="${t.themeTitle}"></button>
                    <button type="button" class="sub-menubar-pill" data-language-button aria-label="${t.languageTitle}" title="${t.languageTitle}">${this.language === 'sv' ? 'EN' : 'SV'}</button>
                    <span class="sub-menubar-divider" aria-hidden="true"></span>
                    <span class="sub-menubar-meta">${t.location}</span>
                    <span class="sub-menubar-divider sub-hide-sm" aria-hidden="true"></span>
                    <time class="sub-menubar-clock" data-clock>${formatClock(new Date(), this.language)}</time>
                </div>
            </div>`;

        this.querySelectorAll('[data-menu-trigger]').forEach((btn) => {
            btn.onclick = () => {
                const name = btn.dataset.menuTrigger;
                this.setOpenMenu(this.openMenu === name ? null : name);
            };
            btn.onmouseenter = () => {
                if (this.openMenu && this.openMenu !== btn.dataset.menuTrigger) {
                    this.setOpenMenu(btn.dataset.menuTrigger);
                }
            };
        });

        this.querySelectorAll('[data-theme-pick]').forEach((btn) => {
            btn.onclick = () => {
                this.applyTheme(btn.dataset.themePick);
                this.setOpenMenu(null);
            };
        });

        const toggleBtn = this.querySelector('[data-theme-toggle]');
        toggleBtn.onclick = () => {
            const isDark = document.documentElement.dataset.theme === 'neo-dark';
            const nextId = isDark
                ? (localStorage.getItem('portfolio-last-light') || 'classic-blue')
                : (localStorage.getItem('portfolio-last-dark') || 'graphite-dark');
            this.applyTheme(nextId);
        };

        const langBtn = this.querySelector('[data-language-button]');
        langBtn.onclick = () => {
            this.language = this.language === 'sv' ? 'en' : 'sv';
            localStorage.setItem('lang', this.language);
            if (this.isBlog) {
                const article = this.path.slice(blogPath.length);
                const nextBlogPath = this.language === 'en' ? '/blogg/en/' : '/blogg/';
                location.assign(nextBlogPath + article);
                return;
            }
            window.dispatchEvent(new CustomEvent('portfolio-language-change', { detail: this.language }));
            this.render();
            this.querySelector('[data-language-button]')?.focus();
        };

        this.updateThemeControls();
    }
}

customElements.define('portfolio-header', PortfolioHeader);
