import { useEffect, useRef, type ReactNode } from 'react';

type RevealProps = {
    children: ReactNode;
    delay?: number;
    className?: string;
};

// Share one observer instead of registering an observer for every section.
let revealObserver: IntersectionObserver | undefined;

function observeReveal(element: HTMLDivElement) {
    if (!('IntersectionObserver' in window) ||
        window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    revealObserver ??= new IntersectionObserver(entries => {
        for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            (entry.target as HTMLElement).dataset.reveal = 'visible';
            revealObserver?.unobserve(entry.target);
        }
    }, { threshold: 0 });

    element.dataset.reveal = 'pending';
    revealObserver.observe(element);
}

export default function Reveal({ children, delay = 0, className }: RevealProps) {
    const elementRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const element = elementRef.current;
        if (!element) return;
        observeReveal(element);
        return () => {
            revealObserver?.unobserve(element);
            delete element.dataset.reveal;
        };
    }, []);

    return (
        <div ref={elementRef} className={className} style={{ transitionDelay: `${delay}s` }}>
            {children}
        </div>
    );
}
