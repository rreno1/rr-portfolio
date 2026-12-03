import { ArrowUpRight, Github } from 'lucide-react';
import Reveal from '../components/Reveal';
import Walkthrough from '../components/Walkthrough';
import { profile } from '../content';

export default function Hero() {
    return (
        <Walkthrough id="top" className="hero shell">
            <div>
                <Reveal>
                    <p className="hero-kicker">{profile.fullName}</p>
                </Reveal>
                <Reveal delay={0.08}>
                    <h1>{profile.displayName}</h1>
                </Reveal>
                <Reveal delay={0.16}>
                    <p className="hero-tagline">{profile.title}</p>
                    <p className="hero-description">{profile.intro}</p>
                </Reveal>
                <Reveal delay={0.24} className="hero-actions">
                    <a className="button primary" href="#work">
                        Explore my work <ArrowUpRight size={18} />
                    </a>
                    <a className="button secondary" href={profile.github} target="_blank" rel="noreferrer">
                        <Github size={18} /> GitHub
                    </a>
                    {profile.resumeUrl && (
                        <a className="button secondary" href={profile.resumeUrl}>Résumé</a>
                    )}
                </Reveal>
            </div>

            <Reveal delay={0.12} className="hero-photo-frame">
                {profile.photoUrl && (
                    <img src={profile.photoUrl} alt={profile.fullName} width="720" height="900" />
                )}
            </Reveal>
        </Walkthrough>
    );
}
