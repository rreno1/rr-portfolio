import Section from '../components/Section';
import Reveal from '../components/Reveal';
import { credentials } from '../content';

export default function Credentials() {
    const education = credentials.filter(item => item.kind === 'degree');
    const certificates = credentials.filter(item => item.kind !== 'degree');

    return (
        <Section id="credentials" title="Education & credentials">
            <div className="credentials-layout">
                <Reveal>
                    <h3 className="credential-label">Education</h3>
                    {education.map(item => (
                        <div className="degree" key={item.title}>
                            <h4>{item.title}</h4>
                            <p>{item.issuer}</p>
                            {item.date && <p>{item.date}</p>}
                        </div>
                    ))}
                </Reveal>
                <Reveal delay={0.08}>
                    <h3 className="credential-label">Eligibility & certifications</h3>
                    {certificates.map(item => (
                        <div key={item.title} className="certificate-row">
                            <h4>{item.title}</h4>
                            <p>{item.issuer}{item.date && ' · ' + item.date}</p>
                        </div>
                    ))}
                </Reveal>
            </div>
        </Section>
    );
}
