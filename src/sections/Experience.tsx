import Section from '../components/Section';
import Reveal from '../components/Reveal';
import { experience } from '../content';

export default function Experience() {
    return (
        <Section id="experience" title="Experience">
            <div className="timeline">
                {experience.map((job, index) => (
                    <Reveal key={job.title} delay={index * 0.08} className="timeline-item">
                        <span className="timeline-period">{job.period}</span>
                        <div>
                            <h3>{job.title}</h3>
                            <span className="organization">{job.organization}</span>
                            <p>{job.description}</p>
                        </div>
                    </Reveal>
                ))}
            </div>
        </Section>
    );
}
