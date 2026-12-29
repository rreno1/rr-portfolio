import { useEffect, useRef, useState } from 'react';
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
        let animationFrame = 0;
        let scrollableHeight = 0;

        function updateProgress() {
            animationFrame = 0;
            const progress = scrollableHeight > 0
                ? Math.min(1, Math.max(0, window.scrollY / scrollableHeight))
                : 0;
            progressBar!.style.transform = `scaleX(${progress})`;
        }

        function scheduleProgressUpdate() {
            if (!animationFrame) animationFrame = requestAnimationFrame(updateProgress);
        }

        function measurePage() {
            scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
            scheduleProgressUpdate();
        }

        const pageObserver = new ResizeObserver(measurePage);
        pageObserver.observe(document.body);
        window.addEventListener('scroll', scheduleProgressUpdate, { passive: true });
        window.addEventListener('resize', measurePage, { passive: true });
        measurePage();

        return () => {
            cancelAnimationFrame(animationFrame);
            pageObserver.disconnect();
            window.removeEventListener('scroll', scheduleProgressUpdate);
            window.removeEventListener('resize', measurePage);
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

                    <div className="nav-links">
                        {navigationLinks.map(link => (
                            <a key={link.id} href={homeHref + '#' + link.id}>{link.label}</a>
                        ))}
                    </div>

                    <div className="nav-actions">
                        <button
                            className="icon-button"
                            onClick={toggleTheme}
                            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
                        >
                            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
                        </button>
                        <button
                            className="icon-button mobile-menu"
                            onClick={() => setMenuOpen(isOpen => !isOpen)}
                            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
                            aria-expanded={menuOpen}
                            aria-controls="mobile-links"
                        >
                            {menuOpen ? <X size={21} /> : <Menu size={21} />}
                        </button>
                    </div>

                    <div id="mobile-links" className="mobile-links" hidden={!menuOpen}>
                        {navigationLinks.map(link => (
                            <a key={link.id} href={homeHref + '#' + link.id} onClick={() => setMenuOpen(false)}>
                                {link.label}
                            </a>
                        ))}
                    </div>
                </nav>
            </header>
        </>
    );
}
