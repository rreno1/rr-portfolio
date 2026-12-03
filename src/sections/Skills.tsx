import Section from '../components/Section';
import Reveal from '../components/Reveal';
import { skills } from '../content';

export default function Skills() {
    return (
        <Section id="expertise" title="What I do">
            <div className="skills-grid">
                {skills.map((skill, index) => (
                    <Reveal key={skill.title} delay={index * 0.06} className="skill-card">
                        <skill.icon size={24} strokeWidth={1.5} aria-hidden="true" />
                        <h3>{skill.title}</h3>
                        <div className="tags">
                            {skill.items.map(item => <span key={item}>{item}</span>)}
                        </div>
                    </Reveal>
                ))}
            </div>
        </Section>
    );
}
