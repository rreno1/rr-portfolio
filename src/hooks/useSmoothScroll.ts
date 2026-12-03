import { useEffect } from 'react';
import { useReducedMotion } from 'motion/react';
import Lenis from 'lenis';

export default function useSmoothScroll() {
    const reducedMotion = useReducedMotion();

    useEffect(() => {
        if (reducedMotion) return;

        const lenis = new Lenis({ autoRaf: true, anchors: true, duration: 1.1 });
        return () => lenis.destroy();
    }, [reducedMotion]);
}
