import { ArrowUpRight } from 'lucide-react';
import Reveal from '../components/Reveal';
import Walkthrough from '../components/Walkthrough';
import { profile } from '../content';

export default function Contact() {
    return (
        <Walkthrough id="contact" className="contact shell">
            <Reveal>
                <h2>Let’s connect<span className="accent">.</span></h2>
                <p>{profile.contactMessage}</p>
                <div className="hero-actions">
                    <a className="button primary" href={profile.github} target="_blank" rel="noreferrer">
                        Connect on GitHub <ArrowUpRight size={18} />
                    </a>
                    {profile.email && (
                        <a className="button secondary" href={'mailto:' + profile.email}>Email me</a>
                    )}
                </div>
            </Reveal>
        </Walkthrough>
    );
}
