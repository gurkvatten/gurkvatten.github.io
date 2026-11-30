const savedTheme = localStorage.getItem('theme');
document.documentElement.dataset.theme =
    savedTheme === 'neo-dark' || savedTheme === 'apex' ? 'neo-dark' : 'neo-light';

function initializeGridParallax() {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const root = document.documentElement;
    let frame = null;

    const updateOffset = () => {
        frame = null;
        // Offset part of the page scroll so the grid moves more slowly than the cards.
        root.style.setProperty('--site-grid-offset', `${window.scrollY * 0.32}px`);
    };

    const onScroll = () => {
        if (frame === null) frame = window.requestAnimationFrame(updateOffset);
    };

    const syncMotionPreference = () => {
        if (reducedMotion.matches) {
            window.removeEventListener('scroll', onScroll);
            window.removeEventListener('pageshow', onScroll);
            if (frame !== null) window.cancelAnimationFrame(frame);
            frame = null;
            root.style.removeProperty('--site-grid-offset');
        } else {
            window.addEventListener('scroll', onScroll, { passive: true });
            window.addEventListener('pageshow', onScroll);
            onScroll();
        }
    };

    reducedMotion.addEventListener('change', syncMotionPreference);
    syncMotionPreference();
}

initializeGridParallax();
