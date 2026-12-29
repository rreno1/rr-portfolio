import { Facebook, Instagram, Mail, Github } from 'lucide-react';
import Reveal from '../components/Reveal';
import CoffeeStrip from './CoffeeStrip';
import { profile } from '../content/profile';

const socialLinks = [
    { label: 'Facebook', href: profile.facebook, icon: Facebook },
    { label: 'Instagram', href: profile.instagram, icon: Instagram },
    { label: 'Email', href: profile.email ? 'mailto:' + profile.email : '', icon: Mail },
    { label: 'GitHub', href: profile.github, icon: Github },
];

export default function Contact() {
    return (
        <section id="contact" className="contact shell">
            <Reveal>
                <h2>Let’s connect<span className="accent">.</span></h2>
                <p>{profile.contactMessage}</p>
                <div className="contact-socials" aria-label="Contact and social profiles">
                    {socialLinks.map(({ label, href, icon: SocialIcon }) =>
                        href ? (
                            <a key={label} className="center-icon glass-surface contact-social-icon" href={href}
                                target={href.startsWith('mailto:') ? undefined : '_blank'}
                                rel={href.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
                                aria-label={label === 'Email' ? 'Send me an email' : 'Visit my ' + label + ' profile'}
                                title={label}>
                                <SocialIcon size={23} aria-hidden="true" />
                            </a>
                        ) : (
                            <span key={label} className="center-icon glass-surface contact-social-icon" role="img"
                                aria-label={label + ' (currently inactive)'} aria-disabled="true"
                                title={label + ' — currently inactive'}>
                                <SocialIcon size={23} aria-hidden="true" />
                            </span>
                        ),
                    )}
                </div>
                <CoffeeStrip />
            </Reveal>
        </section>
    );
}
