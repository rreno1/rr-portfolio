import { useEffect, useRef, useState } from 'react';
import { frameScheduler } from '../utils/frameScheduler';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { profile } from '../content/profile';
import useTheme from '../hooks/useTheme';

const navigationLinks = [
    { id: 'about', label: 'About' },
    { id: 'work', label: 'Work' },
    { id: 'experience', label: 'Experience' },
    { id: 'contact', label: 'Contact' },
];

export default function Navbar({ homeHref = '' }: { homeHref?: string }) {
    const { theme, toggleTheme } = useTheme();
    const [menuOpen, setMenuOpen] = useState(false);
    const scrollProgressRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const progressBar = scrollProgressRef.current;
        if (!progressBar) return;
        const frame = frameScheduler(updateProgress);
        let scrollableHeight = 0;

        function updateProgress() {
            const progress = scrollableHeight > 0
                ? Math.min(1, Math.max(0, window.scrollY / scrollableHeight))
                : 0;
            progressBar!.style.transform = `scaleX(${progress})`;
        }

        function measurePage() {
            scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
            frame.schedule();
        }

        const pageObserver = new ResizeObserver(measurePage);
        pageObserver.observe(document.body);
        const listeners = new AbortController();
        const { signal } = listeners;
        window.addEventListener('scroll', frame.schedule, { passive: true, signal });
        window.addEventListener('resize', measurePage, { passive: true, signal });
        measurePage();

        return () => {
            listeners.abort();
            frame.cancel();
            pageObserver.disconnect();
        };
    }, []);

    useEffect(() => {
        if (!menuOpen) return;

        function closeOnEscape(event: KeyboardEvent) {
            if (event.key === 'Escape') setMenuOpen(false);
        }

        window.addEventListener('keydown', closeOnEscape);
        return () => window.removeEventListener('keydown', closeOnEscape);
    }, [menuOpen]);

    return (
        <>
            <div ref={scrollProgressRef} className="progress" aria-hidden="true" />
            <header className="header">
                <nav className="nav shell" aria-label="Main navigation">
                    <a className="wordmark" href={homeHref || "#top"} aria-label={profile.displayName + ' home'}>
                        rr<span>.</span>
                    </a>

                    <div id="mobile-links" className="nav-links" data-open={menuOpen}>
                        {navigationLinks.map(({ id, label }) => (
                            <a key={id} href={homeHref + '#' + id} onClick={() => setMenuOpen(false)}>{label}</a>
                        ))}
                    </div>

                    <div className="nav-actions">
                        <button
                            className="center-icon icon-button"
                            onClick={toggleTheme}
                            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
                        >
                            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
                        </button>
                        <button
                            className="center-icon icon-button mobile-menu"
                            onClick={() => setMenuOpen(isOpen => !isOpen)}
                            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
                            aria-expanded={menuOpen}
                            aria-controls="mobile-links"
                        >
                            {menuOpen ? <X size={21} /> : <Menu size={21} />}
                        </button>
                    </div>

                </nav>
            </header>
        </>
    );
}
