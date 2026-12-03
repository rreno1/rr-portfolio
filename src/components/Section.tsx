import type { ReactNode } from 'react';
import Reveal from './Reveal';
import Walkthrough from './Walkthrough';

type SectionProps = {
    id: string;
    title: string;
    children: ReactNode;
};

export default function Section({ id, title, children }: SectionProps) {
    return (
        <Walkthrough id={id} className="section shell">
            <Reveal className="section-heading">
                <h2>{title}</h2>
            </Reveal>
            {children}
        </Walkthrough>
    );
}
