import { ArrowUpRight } from 'lucide-react';
import HorizontalCarousel from '../components/HorizontalCarousel';
import Section from '../components/Section';
import { projects } from '../content';

export default function Projects() {
    return (
        <Section id="work" title="Selected work" fullWidth>
            <HorizontalCarousel items={projects} label="Projects" autoplayPixelsPerMs={0.025} initialDelayMs={6000}
                getItemKey={project => project.id}
                renderItem={(project, isDuplicate) => (
                    <article className="project-card" data-project={project.id}>
                        {project.image && (
                            <div className="project-image">
                                <img src={project.image} alt={project.imageAlt} loading="lazy" decoding="async" />
                            </div>
                        )}
                        {project.url && !project.linkLabel && (
                            <a className="project-external-link" href={project.url} target="_blank" rel="noreferrer"
                                tabIndex={isDuplicate ? -1 : undefined} aria-label={'Visit ' + project.title + ' (opens in a new tab)'}>
                                <ArrowUpRight size={20} aria-hidden="true" />
                            </a>
                        )}
                        <div className="project-info">
                            <p className="project-meta">{project.category} · {project.status}</p>
                            <h3>{project.title}</h3>
                            <p>{project.description}</p>
                            <p className="project-stack">{project.stack.join(' · ')}</p>
                            {project.note && <p className="staging-note">{project.note}</p>}
                            {project.url && project.linkLabel && (
                                <a className="button project-action" href={project.url} target="_blank" rel="noreferrer"
                                    tabIndex={isDuplicate ? -1 : undefined} aria-label={project.linkLabel + ' (opens in a new tab)'}>
                                    {project.linkLabel}<ArrowUpRight size={16} aria-hidden="true" />
                                </a>
                            )}
                        </div>
                    </article>
                )}
            />
        </Section>
    );
}
