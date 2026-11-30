const translations = {
    sv: {
        home: 'Hem', blog: 'Blogg', support: 'Garagiste-support', privacy: 'Integritetspolicy',
        skills: 'Färdigheter', timeline: 'Erfarenhet', news: 'Vad jag gör nu', project: 'Projekt',
        navigation: 'Huvudmeny', sections: 'Portfolions avsnitt', theme: 'Växla tema',
        language: 'Byt till engelska', open: 'Öppna meny', close: 'Stäng meny',
    },
    en: {
        home: 'Home', blog: 'Blog', support: 'Garagiste Support', privacy: 'Privacy Policy',
        skills: 'Skills', timeline: 'Experience', news: 'What I’m working on', project: 'Project',
        navigation: 'Main navigation', sections: 'Portfolio sections', theme: 'Toggle theme',
        language: 'Byt till svenska', open: 'Open menu', close: 'Close menu',
    },
};

const icons = {
    moon: '<path d="M20 15.5A8.5 8.5 0 0 1 8.5 4a8.5 8.5 0 1 0 11.5 11.5Z"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4m11.2 11.2L19 19M5 19l1.4-1.4M17.6 6.4 19 5"/>',
    menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
    close: '<path d="m6 6 12 12M6 18 18 6"/>',
};

function icon(name) {
    return `<svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${icons[name]}</svg>`;
}

class PortfolioHeader extends HTMLElement {
    connectedCallback() {
        this.path = location.pathname.replace(/index\.html$/, '').replace(/\/?$/, '/');
        this.isHome = this.path === '/';
        this.isBlog = this.path.startsWith('/blogg/');
        this.language = this.isBlog
            ? (this.path.startsWith('/blogg/en/') ? 'en' : 'sv')
            : (localStorage.getItem('lang') === 'en' ? 'en' : 'sv');
        this.render();
    }

    render() {
        this.lang = this.language;
        const labels = translations[this.language];
        const blogPath = this.language === 'en' ? '/blogg/en/' : '/blogg/';
        const homeLink = this.isHome ? '' : '/';
        const pages = [
            [homeLink + '#hero', labels.home, this.isHome ? 'page' : ''],
            [blogPath, labels.blog, this.isBlog ? (this.path === blogPath ? 'page' : 'location') : ''],
            ['/dos/', 'Dreams of Speed', this.path === '/dos/' ? 'page' : ''],
            ['/garagiste/support/', labels.support, this.path === '/garagiste/support/' ? 'page' : ''],
            ['/garagiste/privacy/', labels.privacy, this.path === '/garagiste/privacy/' ? 'page' : ''],
        ];
        const sections = [
            ['#skills', labels.skills], ['#timeline', labels.timeline],
            ['#news', labels.news], ['#projekt', labels.project],
        ];

        this.innerHTML = `
            <nav class="site-nav" aria-label="${labels.navigation}">
                <a class="site-brand" href="${homeLink}#hero" aria-label="${labels.home}">JK<span>Portfolio</span></a>
                <ul id="site-links" class="site-links" data-open="false">
                    ${pages.map(([href, label, current]) => `<li><a href="${href}"${current ? ` aria-current="${current}"` : ''}>${label}</a></li>`).join('')}
                </ul>
                <div class="site-tools">
                    <button type="button" class="site-control" data-theme-button aria-label="${labels.theme}"></button>
                    <button type="button" class="site-control" data-language-button aria-label="${labels.language}">${this.language === 'sv' ? 'EN' : 'SV'}</button>
                    <button type="button" class="site-control site-menu" aria-controls="site-links" aria-expanded="false" aria-label="${labels.open}">${icon('menu')}</button>
                </div>
            </nav>
            <nav class="section-nav" aria-label="${labels.sections}">
                ${sections.map(([href, label]) => `<a href="${homeLink}${href}">${label}</a>`).join('')}
            </nav>`;

        const links = this.querySelector('.site-links');
        const menu = this.querySelector('.site-menu');
        const themeButton = this.querySelector('[data-theme-button]');
        const languageButton = this.querySelector('[data-language-button]');
        const setMenu = (open) => {
            links.dataset.open = String(open);
            menu.setAttribute('aria-expanded', String(open));
            menu.setAttribute('aria-label', open ? labels.close : labels.open);
            menu.innerHTML = icon(open ? 'close' : 'menu');
        };
        const updateThemeButton = () => {
            const dark = document.documentElement.dataset.theme === 'neo-dark';
            themeButton.setAttribute('aria-pressed', String(dark));
            themeButton.innerHTML = icon(dark ? 'sun' : 'moon');
        };

        updateThemeButton();
        menu.onclick = () => setMenu(links.dataset.open !== 'true');
        this.querySelectorAll('a').forEach((link) => {
            link.onclick = () => setMenu(false);
        });
        this.onkeydown = (event) => {
            if (event.key === 'Escape' && links.dataset.open === 'true') {
                setMenu(false);
                menu.focus();
            }
        };
        themeButton.onclick = () => {
            const next = document.documentElement.dataset.theme === 'neo-dark' ? 'neo-light' : 'neo-dark';
            document.documentElement.dataset.theme = next;
            localStorage.setItem('theme', next);
            updateThemeButton();
        };
        languageButton.onclick = () => {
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
            this.querySelector('[data-language-button]').focus();
        };
    }
}

customElements.define('portfolio-header', PortfolioHeader);
