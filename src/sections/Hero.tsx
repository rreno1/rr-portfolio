import { ArrowUpRight, Github } from 'lucide-react';
import Reveal from '../components/Reveal';
import WarpGrid from '../components/WarpGrid';
import { profile } from '../content';

export default function Hero() {
    return (
        <section id="top" className="hero">
            <WarpGrid />
            <Reveal className="hero-content shell">
                {profile.photoUrl && (
                    <img className="hero-portrait" src={profile.photoUrl} alt={profile.fullName} width="160" height="160" />
                )}
                <p className="hero-kicker">{profile.fullName}</p>
                <h1>{profile.displayName}</h1>
                <p className="hero-tagline">{profile.title}</p>
                <p className="hero-description">{profile.intro}</p>
                <div className="hero-actions">
                    <a className="button primary" href="#work">
                        Explore my work <ArrowUpRight size={18} />
                    </a>
                    <a className="button secondary" href={profile.github} target="_blank" rel="noreferrer">
                        <Github size={18} /> GitHub
                    </a>
                    {profile.resumeUrl && (
                        <a className="button secondary" href={profile.resumeUrl}>Résumé</a>
                    )}
                </div>
            </Reveal>
        </section>
    );
}
