import { useEffect, useState } from 'react';
import { motion, useScroll } from 'motion/react';
import { ArrowUpRight, Menu, Moon, Sun, X } from 'lucide-react';
import { profile } from '../content';
import useTheme from '../hooks/useTheme';

const links = [
    { id: 'about', label: 'About' },
    { id: 'work', label: 'Work' },
    { id: 'expertise', label: 'Expertise' },
    { id: 'experience', label: 'Experience' },
    { id: 'contact', label: 'Contact' },
];

export default function Navbar() {
    const { theme, toggleTheme } = useTheme();
    const [menuOpen, setMenuOpen] = useState(false);
    const { scrollYProgress } = useScroll();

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
            <motion.div className="progress" style={{ scaleX: scrollYProgress }} aria-hidden="true" />
            <header className="header">
                <nav className="nav shell" aria-label="Main navigation">
                    <a className="wordmark" href="#top" aria-label={profile.displayName + ' home'}>
                        rr<span>.</span>
                    </a>

                    <div className="nav-links">
                        {links.slice(0, -1).map(link => (
                            <a key={link.id} href={'#' + link.id}>{link.label}</a>
                        ))}
                    </div>

                    <div className="nav-actions">
                        <a className="nav-contact" href="#contact">
                            Contact <ArrowUpRight size={14} />
                        </a>
                        <button
                            className="icon-button"
                            onClick={toggleTheme}
                            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
                        >
                            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
                        </button>
                        <button
                            className="icon-button mobile-menu"
                            onClick={() => setMenuOpen(!menuOpen)}
                            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
                            aria-expanded={menuOpen}
                            aria-controls="mobile-links"
                        >
                            {menuOpen ? <X size={21} /> : <Menu size={21} />}
                        </button>
                    </div>

                    <div id="mobile-links" className="mobile-links" hidden={!menuOpen}>
                        {links.map(link => (
                            <a key={link.id} href={'#' + link.id} onClick={() => setMenuOpen(false)}>
                                {link.label} <ArrowUpRight size={16} />
                            </a>
                        ))}
                    </div>
                </nav>
            </header>
        </>
    );
}
