export const DESKTOP_THEMES = [
    {
        id: 'classic-blue',
        mode: 'light',
        swatch: '#667aa4',
        accentSwatch: '#3b5ba9',
        label: { sv: 'Klassisk Blå', en: 'Classic Blue' },
    },
    {
        id: 'sunny-retro',
        mode: 'light',
        swatch: '#edd879',
        accentSwatch: '#2f4b8f',
        label: { sv: 'Solig Retro', en: 'Sunny Retro' },
    },
    {
        id: 'seafoam',
        mode: 'light',
        swatch: '#467d84',
        accentSwatch: '#246b73',
        label: { sv: 'Havsgrön', en: 'Seafoam' },
    },
    {
        id: 'sage',
        mode: 'light',
        swatch: '#73937e',
        accentSwatch: '#2e6846',
        label: { sv: 'Salvia', en: 'Sage' },
    },
    {
        id: 'terracotta',
        mode: 'light',
        swatch: '#c97b63',
        accentSwatch: '#9c3b2e',
        label: { sv: 'Terrakotta', en: 'Terracotta' },
    },
    {
        id: 'lavender',
        mode: 'light',
        swatch: '#8c82b8',
        accentSwatch: '#56489a',
        label: { sv: 'Lavendel', en: 'Lavender' },
    },
    {
        id: 'graphite-dark',
        mode: 'dark',
        swatch: '#272d3a',
        accentSwatch: '#6b8ee8',
        label: { sv: 'Grafit Mörk', en: 'Graphite Dark' },
    },
    {
        id: 'midnight-amber',
        mode: 'dark',
        swatch: '#252129',
        accentSwatch: '#d99a32',
        label: { sv: 'Midnatt & Bärnsten', en: 'Midnight Amber' },
    },
    {
        id: 'terminal-green',
        mode: 'dark',
        swatch: '#192622',
        accentSwatch: '#34c77b',
        label: { sv: 'Terminal Grön', en: 'Terminal Green' },
    },
];

export const THEME_BY_ID = Object.fromEntries(DESKTOP_THEMES.map((theme) => [theme.id, theme]));
export const DEFAULT_LIGHT_THEME = 'classic-blue';
export const DEFAULT_DARK_THEME = 'graphite-dark';
