import { useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';

type WalkthroughProps = {
    id: string;
    className: string;
    children: ReactNode;
};

export default function Walkthrough({ id, className, children }: WalkthroughProps) {
    const track = useRef<HTMLElement>(null);
    const content = useRef<HTMLDivElement>(null);
    const [pinned, setPinned] = useState(false);
    const reducedMotion = useReducedMotion();
    const { scrollYProgress } = useScroll({
        target: track,
        offset: ['start end', 'end start'],
    });

    // Keep long sections in the normal page flow when they cannot fit on screen.
    useLayoutEffect(() => {
        const element = content.current;
        if (!element || reducedMotion) {
            setPinned(false);
            return;
        }

        function measure() {
            if (!element) return;
            setPinned(
                window.matchMedia('(min-width: 900px) and (min-height: 700px)').matches &&
                element.offsetHeight <= window.innerHeight - 100,
            );
        }

        const observer = new ResizeObserver(measure);
        observer.observe(element);
        window.addEventListener('resize', measure);
        measure();

        return () => {
            observer.disconnect();
            window.removeEventListener('resize', measure);
        };
    }, [reducedMotion]);

    const finalScene = id === 'contact';
    const direction = id === 'about' || id === 'experience' ? -1 : 1;
    const stages = [0, 0.23, 0.36, 0.56, 0.76, 1];

    // Approach the content, hold it at reading size, then move past it.
    const scale = useTransform(scrollYProgress, stages, [
        0.73, 0.91, 1, 1, finalScene ? 1 : 1.16, finalScene ? 1 : 1.3,
    ]);
    const x = useTransform(scrollYProgress, stages, [
        -direction * 30, 0, 0, 0, finalScene ? 0 : direction * 90, finalScene ? 0 : direction * 180,
    ]);
    const y = useTransform(scrollYProgress, stages, [
        60, 15, 0, 0, finalScene ? 0 : -25, finalScene ? 0 : -65,
    ]);
    const opacity = useTransform(scrollYProgress, stages, [
        0.4, 0.92, 1, 1, finalScene ? 1 : 0.72, finalScene ? 1 : 0.15,
    ]);
    const gentleScale = useTransform(scrollYProgress, [0, 0.25, 0.8, 1], [0.95, 1, 1, 1.025]);

    const style = reducedMotion
        ? undefined
        : pinned
            ? { scale, x, y, opacity }
            : { scale: gentleScale };

    return (
        <section ref={track} id={id} className="walkthrough" data-pinned={pinned}>
            <div className="walkthrough-stage">
                <motion.div ref={content} className={className + ' scene-content'} style={style}>
                    {children}
                </motion.div>
            </div>
        </section>
    );
}
