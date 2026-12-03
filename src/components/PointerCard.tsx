import type { PointerEvent, ReactNode } from 'react';

type PointerCardProps = {
    className: string;
    children: ReactNode;
};

export default function PointerCard({ className, children }: PointerCardProps) {
    function move(event: PointerEvent<HTMLElement>) {
        if (event.pointerType === 'touch') return;

        const card = event.currentTarget;
        const bounds = card.getBoundingClientRect();
        const x = (event.clientX - bounds.left) / bounds.width - 0.5;
        const y = (event.clientY - bounds.top) / bounds.height - 0.5;

        card.style.setProperty('--pointer-x', `${x * 18}px`);
        card.style.setProperty('--pointer-y', `${y * 18}px`);
        card.style.setProperty('--tilt-x', `${y * -5}deg`);
        card.style.setProperty('--tilt-y', `${x * 5}deg`);
    }

    function reset(event: PointerEvent<HTMLElement>) {
        for (const property of ['--pointer-x', '--pointer-y', '--tilt-x', '--tilt-y']) {
            event.currentTarget.style.removeProperty(property);
        }
    }

    return (
        <article className={className} onPointerMove={move} onPointerLeave={reset}>
            {children}
        </article>
    );
}
