import { ArrowUpRight } from 'lucide-react';
import Section from '../components/Section';
import Reveal from '../components/Reveal';
import PointerCard from '../components/PointerCard';
import { projects } from '../content';

export default function Projects() {
    return (
        <Section id="work" title="Selected work">
            <Reveal className="project-gallery">
                {projects.map(project => (
                    <PointerCard key={project.id} className="project-card">
                        <a className="project-image" href={project.url} target="_blank" rel="noreferrer" aria-label={'Visit ' + project.title}>
                            <img src={project.image} alt={project.imageAlt} width="600" height="400" loading="lazy" />
                            <span className="image-link"><ArrowUpRight size={20} /></span>
                        </a>
                        <div className="project-info">
                            <p className="project-meta">{project.category} · {project.status}</p>
                            <h3>{project.title}</h3>
                            <p>{project.description}</p>
                            <p className="project-stack">{project.stack.join(' · ')}</p>
                            {project.note && <p className="staging-note">{project.note}</p>}
                            <a className="project-link" href={project.url} target="_blank" rel="noreferrer">
                                Visit website <ArrowUpRight size={17} />
                            </a>
                        </div>
                    </PointerCard>
                ))}
            </Reveal>
        </Section>
    );
}
