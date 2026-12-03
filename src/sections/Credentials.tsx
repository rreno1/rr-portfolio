import { BadgeCheck, GraduationCap } from 'lucide-react';
import Section from '../components/Section';
import Reveal from '../components/Reveal';
import { credentials } from '../content';

export default function Credentials() {
    return (
        <Section id="credentials" title="Education & credentials">
            <div className="credential-grid">
                {credentials.map((credential, index) => (
                    <Reveal key={credential.title} delay={index * 0.05} className="credential-card">
                        {credential.kind === 'degree' ? <GraduationCap size={24} /> : <BadgeCheck size={24} />}
                        <div>
                            <h3>{credential.title}</h3>
                            <p>{credential.issuer}{credential.date && ' · ' + credential.date}</p>
                        </div>
                    </Reveal>
                ))}
            </div>
        </Section>
    );
}
