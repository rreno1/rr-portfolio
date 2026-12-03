import Section from '../components/Section';
import Reveal from '../components/Reveal';
import PointerCard from '../components/PointerCard';
import { credentials } from '../content';

export default function Credentials() {
    return (
        <Section id="credentials" title="Education & credentials">
            <Reveal className="credentials-layout">
                {credentials.map(item => (
                    <PointerCard key={item.title} className={'credential-card ' + item.kind}>
                        <div className="credential-meta">
                            <span>{item.label}</span>
                            <span>{item.date}</span>
                        </div>
                        <h3>{item.title}</h3>
                        <p>{item.issuer}</p>
                    </PointerCard>
                ))}
            </Reveal>
        </Section>
    );
}
