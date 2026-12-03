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
                        {project.url && project.image ? (
                            <a className="project-image" href={project.url} target="_blank" rel="noreferrer" aria-label={'Visit ' + project.title}>
                                <img src={project.image} alt={project.imageAlt} width="600" height="400" loading="lazy" />
                                <span className="image-link"><ArrowUpRight size={20} /></span>
                            </a>
                        ) : project.image ? (
                            <div className="project-image">
                                <img src={project.image} alt={project.imageAlt} width="600" height="400" loading="lazy" />
                            </div>
                        ) : (
                            <div className="project-image" style={{ display: 'grid', placeItems: 'center', textAlign: 'center', padding: 24 }}>
                                <div>
                                    <span style={{ fontSize: 'clamp(42px, 7vw, 72px)', fontWeight: 650, letterSpacing: '-.07em', lineHeight: 1 }}>{project.title.toLowerCase()}</span>
                                    <p style={{ color: 'var(--muted)', fontSize: 14, marginTop: 12 }}>{project.category}</p>
                                </div>
                            </div>
                        )}
                        <div className="project-info">
                            <p className="project-meta">{project.category} · {project.status}</p>
                            <h3>{project.title}</h3>
                            <p>{project.description}</p>
                            <p className="project-stack">{project.stack.join(' · ')}</p>
                            {project.note && <p className="staging-note">{project.note}</p>}
                            {project.url && (
                                <a className="project-link" href={project.url} target="_blank" rel="noreferrer">
                                    Visit website <ArrowUpRight size={17} />
                                </a>
                            )}
                        </div>
                    </PointerCard>
                ))}
            </Reveal>
        </Section>
    );
}
