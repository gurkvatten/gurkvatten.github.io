(function initializePortfolioTheme() {
    const darkThemeIds = new Set(['graphite-dark', 'midnight-amber', 'terminal-green']);
    const validThemeIds = new Set([
        'classic-blue',
        'sunny-retro',
        'seafoam',
        'sage',
        'terracotta',
        'lavender',
        'graphite-dark',
        'midnight-amber',
        'terminal-green',
    ]);

    const savedPortfolioTheme = localStorage.getItem('portfolio-theme');
    const savedLegacyTheme = localStorage.getItem('theme');

    let themeId = 'classic-blue';
    if (savedPortfolioTheme && validThemeIds.has(savedPortfolioTheme)) {
        themeId = savedPortfolioTheme;
    } else if (savedLegacyTheme === 'neo-dark' || savedLegacyTheme === 'apex') {
        themeId = 'graphite-dark';
    }

    const mode = darkThemeIds.has(themeId) ? 'neo-dark' : 'neo-light';
    document.documentElement.dataset.theme = mode;
    document.documentElement.dataset.portfolioTheme = themeId;

    window.applyPortfolioTheme = function applyPortfolioTheme(nextThemeId) {
        const safeId = validThemeIds.has(nextThemeId) ? nextThemeId : 'classic-blue';
        const nextMode = darkThemeIds.has(safeId) ? 'neo-dark' : 'neo-light';
        document.documentElement.dataset.theme = nextMode;
        document.documentElement.dataset.portfolioTheme = safeId;
        localStorage.setItem('theme', nextMode);
        localStorage.setItem('portfolio-theme', safeId);
        if (nextMode === 'neo-dark') {
            localStorage.setItem('portfolio-last-dark', safeId);
        } else {
            localStorage.setItem('portfolio-last-light', safeId);
        }
        window.dispatchEvent(new CustomEvent('portfolio-theme-change', { detail: { themeId: safeId, mode: nextMode } }));
    };
})();
