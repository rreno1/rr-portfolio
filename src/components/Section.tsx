import type { ReactNode } from 'react';
import Reveal from './Reveal';

type SectionProps = {
    id: string;
    title: string;
    children: ReactNode;
    fullWidth?: boolean;
};

export default function Section({ id, title, children, fullWidth = false }: SectionProps) {
    return (
        <section id={id} className={fullWidth ? "section section-full-width" : "section shell"}>
            <Reveal className={fullWidth ? "section-heading shell" : "section-heading"}>
                <h2>{title}</h2>
            </Reveal>
            {children}
        </section>
    );
}
