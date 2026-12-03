import { useEffect, useRef } from 'react';

export default function WarpGrid() {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        const hero = canvas?.parentElement;
        const context = canvas?.getContext('2d');
        if (!canvas || !hero || !context) return;

        const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
        const spacing = 36;
        const radius = 125;
        const pointer = { x: 0, y: 0, strength: 0 };
        const target = { ...pointer };
        let width = 0;
        let height = 0;
        let frame = 0;
        let lineColor = '';

        function point(x: number, y: number): [number, number] {
            const dx = x - pointer.x;
            const dy = y - pointer.y;
            const influence = Math.exp(-(dx * dx + dy * dy) / (radius * radius));
            const force = influence * pointer.strength * 0.9;
            return [x + dx * force, y + dy * force];
        }

        function draw() {
            if (!context) return;
            context.clearRect(0, 0, width, height);
            context.strokeStyle = lineColor;
            context.lineWidth = 0.8;
            context.beginPath();

            for (let x = -spacing; x <= width + spacing; x += spacing) {
                context.moveTo(...point(x, -spacing));
                for (let y = -spacing + 6; y <= height + spacing; y += 6) {
                    context.lineTo(...point(x, y));
                }
            }

            for (let y = -spacing; y <= height + spacing; y += spacing) {
                context.moveTo(...point(-spacing, y));
                for (let x = -spacing + 6; x <= width + spacing; x += 6) {
                    context.lineTo(...point(x, y));
                }
            }

            context.stroke();
        }

        // Animate only while the grid is responding or returning to rest.
        function animate() {
            pointer.x += (target.x - pointer.x) * 0.2;
            pointer.y += (target.y - pointer.y) * 0.2;
            pointer.strength += (target.strength - pointer.strength) * 0.14;
            draw();

            const moving = Math.abs(target.strength - pointer.strength) > 0.005 ||
                (target.strength > 0 && Math.hypot(target.x - pointer.x, target.y - pointer.y) > 0.5);

            if (moving) {
                frame = requestAnimationFrame(animate);
            } else {
                Object.assign(pointer, target);
                draw();
                frame = 0;
            }
        }

        function start() {
            if (!frame) frame = requestAnimationFrame(animate);
        }

        function resize() {
            if (!canvas || !hero || !context) return;
            width = hero.clientWidth;
            height = hero.clientHeight;
            const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
            canvas.width = Math.round(width * pixelRatio);
            canvas.height = Math.round(height * pixelRatio);
            context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
            lineColor = getComputedStyle(hero).getPropertyValue('--grid-line').trim();
            draw();
        }

        function moveTo(clientX: number, clientY: number) {
            if (!hero || reducedMotion.matches) return;
            const bounds = hero.getBoundingClientRect();
            target.x = clientX - bounds.left;
            target.y = clientY - bounds.top;
            if (pointer.strength < 0.01) {
                pointer.x = target.x;
                pointer.y = target.y;
            }
            target.strength = 1;
            start();
        }

        function move(event: PointerEvent) {
            if (event.pointerType !== 'touch') moveTo(event.clientX, event.clientY);
        }

        function touch(event: TouchEvent) {
            const finger = event.touches[0];
            if (event.touches.length === 1 && finger) {
                moveTo(finger.clientX, finger.clientY);
            } else {
                reset();
            }
        }

        function reset() {
            target.strength = 0;
            if (reducedMotion.matches) {
                cancelAnimationFrame(frame);
                frame = 0;
                pointer.strength = 0;
                draw();
            } else {
                start();
            }
        }

        const sizeObserver = new ResizeObserver(resize);
        sizeObserver.observe(hero);
        const themeObserver = new MutationObserver(resize);
        themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
        hero.addEventListener('pointermove', move);
        hero.addEventListener('pointerleave', reset);
        hero.addEventListener('touchstart', touch, { passive: true });
        hero.addEventListener('touchmove', touch, { passive: true });
        hero.addEventListener('touchend', reset, { passive: true });
        hero.addEventListener('touchcancel', reset, { passive: true });
        reducedMotion.addEventListener('change', reset);
        resize();

        return () => {
            cancelAnimationFrame(frame);
            sizeObserver.disconnect();
            themeObserver.disconnect();
            hero.removeEventListener('pointermove', move);
            hero.removeEventListener('pointerleave', reset);
            hero.removeEventListener('touchstart', touch);
            hero.removeEventListener('touchmove', touch);
            hero.removeEventListener('touchend', reset);
            hero.removeEventListener('touchcancel', reset);
            reducedMotion.removeEventListener('change', reset);
        };
    }, []);

    return <canvas ref={canvasRef} className="warp-grid" aria-hidden="true" />;
}
