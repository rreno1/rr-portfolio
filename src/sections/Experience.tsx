import Section from '../components/Section';
import Reveal from '../components/Reveal';
import { experience } from '../content/experience';

export default function Experience() {
    return (
        <Section id="experience" title="Experience">
            <div className="timeline">
                {experience.map((job, index) => (
                    <Reveal key={job.title} delay={index * 0.08} className="timeline-item">
                        <p className="timeline-period">{job.period}</p>
                        <h3>{job.title}</h3>
                        <p className="organization">{job.organization}</p>
                        <p>{job.description}</p>
                    </Reveal>
                ))}
            </div>
        </Section>
    );
}
