import Section from '../components/Section';
import Reveal from '../components/Reveal';
import { profile } from '../content/profile';

export default function About() {
    return (
        <Section id="about" title="About me">
            <Reveal>
                <p className="large-copy">{profile.about}</p>
                <p className="large-copy">{profile.aboutAI}</p>
            </Reveal>
        </Section>
    );
}
