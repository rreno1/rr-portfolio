import Section from '../components/Section';
import Reveal from '../components/Reveal';
import { credentials } from '../content/credentials';

export default function Credentials() {
    return (
        <Section id="credentials" title="Education & credentials">
            <Reveal className="credentials-layout">
                {credentials.map(credential => (
                    <article key={credential.title} className={'glass-surface credential-card ' + credential.kind}>
                        <div className="credential-meta">
                            <span>{credential.label}</span>
                            <span>{credential.date}</span>
                        </div>
                        <h3>{credential.title}</h3>
                        <p>{credential.issuer}</p>
                    </article>
                ))}
            </Reveal>
        </Section>
    );
}
