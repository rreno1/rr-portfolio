import { profile } from '../content/profile';

export default function Footer() {
    return (
        <footer className="footer shell">
            <span>© {new Date().getFullYear()} {profile.shortName}</span>
            <a href="#top">Back to top ↑</a>
        </footer>
    );
}
