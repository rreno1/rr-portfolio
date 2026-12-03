import Section from '../components/Section';
import Reveal from '../components/Reveal';
import { profile, skills } from '../content';

export default function About() {
    return (
        <Section id="about" title="About me">
            <div className="about-layout">
                <Reveal>
                    <p className="large-copy">{profile.about}</p>
                </Reveal>
                <Reveal delay={0.08} className="skill-list">
                    {skills.map(skill => (
                        <div key={skill.title} className="skill-row">
                            <h3>{skill.title}</h3>
                            <p>{skill.items.join(' · ')}</p>
                        </div>
                    ))}
                </Reveal>
            </div>
        </Section>
    );
}
