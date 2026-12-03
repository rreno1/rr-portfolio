import { ArrowUpRight } from 'lucide-react';
import Section from '../components/Section';
import Reveal from '../components/Reveal';
import { projects } from '../content';

export default function Projects() {
    return (
        <Section id="work" title="Selected work">
            {projects.map(project => (
                <Reveal key={project.id} className="project-card">
                    <a className="project-image" href={project.url} target="_blank" rel="noreferrer" aria-label={'Visit ' + project.title}>
                        <img src={project.image} alt={project.imageAlt} width="600" height="400" loading="lazy" />
                        <span className="image-link"><ArrowUpRight size={20} /></span>
                    </a>
                    <div className="project-info">
                        <div className="project-meta">
                            <span>{project.category}</span>
                            <span className="status">{project.status}</span>
                        </div>
                        <h3>{project.title}</h3>
                        <p>{project.description}</p>
                        <div className="tags">
                            {project.stack.map(technology => <span key={technology}>{technology}</span>)}
                        </div>
                        {project.note && <p className="staging-note">{project.note}</p>}
                        <a className="button primary" href={project.url} target="_blank" rel="noreferrer">
                            Visit website <ArrowUpRight size={17} />
                        </a>
                    </div>
                </Reveal>
            ))}
        </Section>
    );
}
