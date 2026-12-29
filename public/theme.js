(() => {
    const preferred = matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
    let theme = preferred;
    try {
        const saved = localStorage.getItem('rr-theme');
        if (saved === 'light' || saved === 'dark') theme = saved;
    } catch {
        // Preferences may be unavailable in private browsing.
    }
    document.documentElement.dataset.theme = theme;
})();
