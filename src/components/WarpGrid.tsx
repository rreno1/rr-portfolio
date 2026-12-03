import { useEffect, useRef } from 'react';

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
        let animationFrame = 0;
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

            const isWarped = currentPointer.strength > 0.005;
            for (let x = -GRID_SPACING; x <= canvasWidth + GRID_SPACING; x += GRID_SPACING) {
                if (!isWarped) {
                    context!.moveTo(x, 0);
                    context!.lineTo(x, canvasHeight);
                    continue;
                }
                addWarpedVertex(x, -GRID_SPACING, true);
                for (let y = -GRID_SPACING + SAMPLE_STEP; y <= canvasHeight + GRID_SPACING; y += SAMPLE_STEP) {
                    addWarpedVertex(x, y);
                }
            }

            for (let y = -GRID_SPACING; y <= canvasHeight + GRID_SPACING; y += GRID_SPACING) {
                if (!isWarped) {
                    context!.moveTo(0, y);
                    context!.lineTo(canvasWidth, y);
                    continue;
                }
                addWarpedVertex(-GRID_SPACING, y, true);
                for (let x = -GRID_SPACING + SAMPLE_STEP; x <= canvasWidth + GRID_SPACING; x += SAMPLE_STEP) {
                    addWarpedVertex(x, y);
                }
            }
            context!.stroke();
        }

        function animateGrid() {
            animationFrame = 0;
            currentPointer.x += (targetPointer.x - currentPointer.x) * 0.2;
            currentPointer.y += (targetPointer.y - currentPointer.y) * 0.2;
            currentPointer.strength += (targetPointer.strength - currentPointer.strength) * 0.14;

            const isMoving = Math.abs(targetPointer.strength - currentPointer.strength) > 0.005 ||
                (targetPointer.strength > 0 &&
                    Math.hypot(targetPointer.x - currentPointer.x, targetPointer.y - currentPointer.y) > 0.5);
            if (!isMoving) Object.assign(currentPointer, targetPointer);
            drawGrid();
            if (isMoving && !document.hidden) animationFrame = requestAnimationFrame(animateGrid);
        }

        function scheduleGridAnimation() {
            if (!animationFrame && !document.hidden) animationFrame = requestAnimationFrame(animateGrid);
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
                cancelAnimationFrame(animationFrame);
                animationFrame = 0;
                currentPointer.strength = 0;
                drawGrid();
            } else if (currentPointer.strength > 0.005 || animationFrame) {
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
        hero.addEventListener('pointermove', handlePointerMove, { passive: true });
        hero.addEventListener('pointerleave', resetGrid);
        hero.addEventListener('touchstart', handleTouchMove, { passive: true });
        hero.addEventListener('touchmove', handleTouchMove, { passive: true });
        hero.addEventListener('touchend', resetGrid, { passive: true });
        hero.addEventListener('touchcancel', resetGrid, { passive: true });
        reducedMotion.addEventListener('change', resetGrid);
        document.addEventListener('visibilitychange', resetGrid);
        gridColor = getComputedStyle(hero).getPropertyValue('--grid-line').trim();
        resizeCanvas();

        return () => {
            cancelAnimationFrame(animationFrame);
            sizeObserver.disconnect();
            themeObserver.disconnect();
            hero.removeEventListener('pointermove', handlePointerMove);
            hero.removeEventListener('pointerleave', resetGrid);
            hero.removeEventListener('touchstart', handleTouchMove);
            hero.removeEventListener('touchmove', handleTouchMove);
            hero.removeEventListener('touchend', resetGrid);
            hero.removeEventListener('touchcancel', resetGrid);
            reducedMotion.removeEventListener('change', resetGrid);
            document.removeEventListener('visibilitychange', resetGrid);
        };
    }, []);

    return <canvas ref={canvasRef} className="warp-grid" aria-hidden="true" />;
}
