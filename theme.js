const savedTheme = localStorage.getItem('theme');
document.documentElement.dataset.theme =
    savedTheme === 'neo-dark' || savedTheme === 'apex' ? 'neo-dark' : 'neo-light';
