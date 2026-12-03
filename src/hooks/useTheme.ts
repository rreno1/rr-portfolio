import { useEffect, useState } from 'react';

export default function useTheme() {
    const [theme, setTheme] = useState(
        document.documentElement.dataset.theme === 'light' ? 'light' : 'dark',
    );

    useEffect(() => {
        document.documentElement.dataset.theme = theme;

        try {
            localStorage.setItem('rr-theme', theme);
        } catch {
            // Theme still works when storage is unavailable.
        }
    }, [theme]);

    function toggleTheme() {
        setTheme(current => current === 'dark' ? 'light' : 'dark');
    }

    return { theme, toggleTheme };
}
