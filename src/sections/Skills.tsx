import Section from '../components/Section';
import Reveal from '../components/Reveal';
import { skills } from '../content';

export default function Skills() {
    return (
        <Section id="expertise" title="What I do">
            <div className="skill-list">
                {skills.map((skill, index) => (
                    <Reveal key={skill.title} delay={index * 0.06} className="skill-row">
                        <h3>{skill.title}</h3>
                        <p>{skill.items.join(' · ')}</p>
                    </Reveal>
                ))}
            </div>
        </Section>
    );
}
