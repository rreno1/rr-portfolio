import { useEffect, useRef } from 'react';
import { frameScheduler } from '../utils/frameScheduler';

const GRID_SPACING = 36;
const WARP_RADIUS_SQUARED = 125 ** 2;
const MAX_CANVAS_PIXELS = 2_000_000;
const MAX_PIXEL_RATIO = 1.5;
const SAMPLE_STEP = 10;

export default function WarpGrid() {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        const hero = canvas?.parentElement;
        const context = canvas?.getContext('2d');
        if (!canvas || !hero || !context) return;

        const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
        const currentPointer = { x: 0, y: 0, strength: 0 };
        const targetPointer = { ...currentPointer };
        let canvasWidth = 0;
        let canvasHeight = 0;
        const frame = frameScheduler(animateGrid);
        let gridColor = '';

        function addWarpedVertex(x: number, y: number, isFirstVertex = false) {
            const deltaX = x - currentPointer.x;
            const deltaY = y - currentPointer.y;
            const distanceSquared = deltaX * deltaX + deltaY * deltaY;
            const force = distanceSquared < WARP_RADIUS_SQUARED * 9
                ? Math.exp(-distanceSquared / WARP_RADIUS_SQUARED) * currentPointer.strength * 0.9
                : 0;
            const warpedX = x + deltaX * force;
            const warpedY = y + deltaY * force;
            if (isFirstVertex) context!.moveTo(warpedX, warpedY);
            else context!.lineTo(warpedX, warpedY);
        }

        function drawGrid() {
            context!.clearRect(0, 0, canvasWidth, canvasHeight);
            context!.strokeStyle = gridColor;
            context!.lineWidth = 0.8;
            context!.beginPath();

            drawLines(true, canvasWidth, canvasHeight);
            drawLines(false, canvasHeight, canvasWidth);
            context!.stroke();
        }

        function drawLines(vertical: boolean, width: number, length: number) {
            const isWarped = currentPointer.strength > 0.005;
            for (let offset = -GRID_SPACING; offset <= width + GRID_SPACING; offset += GRID_SPACING) {
                if (!isWarped) {
                    context!.moveTo(vertical ? offset : 0, vertical ? 0 : offset);
                    context!.lineTo(vertical ? offset : length, vertical ? length : offset);
                    continue;
                }
                addWarpedVertex(vertical ? offset : -GRID_SPACING, vertical ? -GRID_SPACING : offset, true);
                for (let point = -GRID_SPACING + SAMPLE_STEP; point <= length + GRID_SPACING; point += SAMPLE_STEP) {
                    addWarpedVertex(vertical ? offset : point, vertical ? point : offset);
                }
            }
        }

        function animateGrid() {
            currentPointer.x += (targetPointer.x - currentPointer.x) * 0.2;
            currentPointer.y += (targetPointer.y - currentPointer.y) * 0.2;
            currentPointer.strength += (targetPointer.strength - currentPointer.strength) * 0.14;

            const isMoving = Math.abs(targetPointer.strength - currentPointer.strength) > 0.005 ||
                (targetPointer.strength > 0 &&
                    Math.hypot(targetPointer.x - currentPointer.x, targetPointer.y - currentPointer.y) > 0.5);
            if (!isMoving) Object.assign(currentPointer, targetPointer);
            drawGrid();
            if (isMoving && !document.hidden) frame.schedule();
        }

        function scheduleGridAnimation() {
            if (!document.hidden) frame.schedule();
        }

        function updateGridColor() {
            gridColor = getComputedStyle(hero!).getPropertyValue('--grid-line').trim();
            drawGrid();
        }

        function resizeCanvas() {
            canvasWidth = hero!.clientWidth;
            canvasHeight = hero!.clientHeight;
            if (!canvasWidth || !canvasHeight) return;

            const pixelRatio = Math.min(
                window.devicePixelRatio || 1,
                MAX_PIXEL_RATIO,
                Math.sqrt(MAX_CANVAS_PIXELS / (canvasWidth * canvasHeight)),
            );
            const pixelWidth = Math.round(canvasWidth * pixelRatio);
            const pixelHeight = Math.round(canvasHeight * pixelRatio);
            if (canvas!.width !== pixelWidth) canvas!.width = pixelWidth;
            if (canvas!.height !== pixelHeight) canvas!.height = pixelHeight;
            context!.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
            drawGrid();
        }

        function updatePointer(clientX: number, clientY: number) {
            if (reducedMotion.matches || document.hidden) return;
            const bounds = hero!.getBoundingClientRect();
            targetPointer.x = clientX - bounds.left;
            targetPointer.y = clientY - bounds.top;
            if (currentPointer.strength < 0.01) {
                currentPointer.x = targetPointer.x;
                currentPointer.y = targetPointer.y;
            }
            targetPointer.strength = 1;
            scheduleGridAnimation();
        }

        function resetGrid() {
            targetPointer.strength = 0;
            if (reducedMotion.matches || document.hidden) {
                frame.cancel();
                currentPointer.strength = 0;
                drawGrid();
            } else if (currentPointer.strength > 0.005 || frame.pending) {
                scheduleGridAnimation();
            }
        }

        function handlePointerMove(event: PointerEvent) {
            if (event.pointerType !== 'touch') updatePointer(event.clientX, event.clientY);
        }

        function handleTouchMove(event: TouchEvent) {
            const finger = event.touches[0];
            if (event.touches.length === 1 && finger) updatePointer(finger.clientX, finger.clientY);
            else resetGrid();
        }

        const sizeObserver = new ResizeObserver(resizeCanvas);
        sizeObserver.observe(hero);
        const themeObserver = new MutationObserver(updateGridColor);
        themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
        const listeners = new AbortController();
        const { signal } = listeners;
        hero.addEventListener('pointermove', handlePointerMove, { passive: true, signal });
        hero.addEventListener('pointerleave', resetGrid, { signal });
        hero.addEventListener('touchstart', handleTouchMove, { passive: true, signal });
        hero.addEventListener('touchmove', handleTouchMove, { passive: true, signal });
        hero.addEventListener('touchend', resetGrid, { passive: true, signal });
        hero.addEventListener('touchcancel', resetGrid, { passive: true, signal });
        reducedMotion.addEventListener('change', resetGrid, { signal });
        document.addEventListener('visibilitychange', resetGrid, { signal });
        gridColor = getComputedStyle(hero).getPropertyValue('--grid-line').trim();
        resizeCanvas();

        return () => {
            listeners.abort();
            frame.cancel();
            sizeObserver.disconnect();
            themeObserver.disconnect();
        };
    }, []);

    return <canvas ref={canvasRef} className="warp-grid" aria-hidden="true" />;
}
