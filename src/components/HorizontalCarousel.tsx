import { useEffect, useId, useRef, useState, type ReactNode } from 'react';

const AUTOPLAY_PIXELS_PER_MS = 0.02;
const MANUAL_SCROLL_GRACE_MS = 220;
const CAROUSEL_GAP = 16;

type CarouselProps<Item> = {
    items: readonly Item[];
    label: string;
    getItemKey: (item: Item) => string;
    renderItem: (item: Item, isDuplicate: boolean) => ReactNode;
};

export default function HorizontalCarousel<Item>({
    items, label, getItemKey, renderItem,
}: CarouselProps<Item>) {
    const viewportId = useId();
    const viewportRef = useRef<HTMLDivElement>(null);
    const firstGroupRef = useRef<HTMLDivElement>(null);
    const [isPaused, setIsPaused] = useState(false);
    const [prefersReducedMotion, setPrefersReducedMotion] = useState(
        () => window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    );
    const [layout, setLayout] = useState({ repeatCount: 1, loopWidth: 0 });
    const canAutoplay = items.length > 1 && !prefersReducedMotion;
    const groupCount = canAutoplay ? layout.repeatCount * 2 : 1;

    useEffect(() => {
        const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
        const updatePreference = () => setPrefersReducedMotion(preference.matches);
        preference.addEventListener('change', updatePreference);
        return () => preference.removeEventListener('change', updatePreference);
    }, []);

    useEffect(() => {
        const viewport = viewportRef.current;
        const firstGroup = firstGroupRef.current;
        if (!viewport || !firstGroup) return;

        function measureCarousel() {
            const groupWidth = firstGroup!.getBoundingClientRect().width + CAROUSEL_GAP;
            if (groupWidth <= CAROUSEL_GAP) return;
            // The first half must cover the entire viewport, even on ultrawide displays.
            const repeatCount = Math.max(1, Math.ceil((viewport!.clientWidth + CAROUSEL_GAP) / groupWidth));
            const loopWidth = groupWidth * repeatCount;
            setLayout(previous => previous.repeatCount === repeatCount && previous.loopWidth === loopWidth
                ? previous : { repeatCount, loopWidth });
        }

        const sizeObserver = new ResizeObserver(measureCarousel);
        sizeObserver.observe(viewport);
        sizeObserver.observe(firstGroup);
        measureCarousel();
        return () => sizeObserver.disconnect();
    }, [items.length]);

    useEffect(() => {
        const viewport = viewportRef.current;
        const loopWidth = layout.loopWidth;
        if (!viewport || !canAutoplay || isPaused || !loopWidth) return;

        let animationFrame = 0;
        let lastFrameTime = 0;
        let scrollPosition = viewport.scrollLeft;
        let lastWrittenPosition = scrollPosition;
        let manualScrollUntil = 0;
        let isPointerDown = false;
        let hasKeyboardFocus = viewport.matches(':focus-visible') || !!viewport.querySelector(':focus-visible');
        let isVisible = false;

        function animate(timestamp: number) {
            animationFrame = 0;
            const elapsed = lastFrameTime ? Math.min(timestamp - lastFrameTime, 50) : 0;
            lastFrameTime = timestamp;
            const actualPosition = viewport!.scrollLeft;

            // Native touch, wheel, trackpad and keyboard scrolling remain in control.
            if (Math.abs(actualPosition - lastWrittenPosition) > 0.5) {
                scrollPosition = actualPosition;
                lastWrittenPosition = actualPosition;
                manualScrollUntil = timestamp + MANUAL_SCROLL_GRACE_MS;
            }

            if (!isPointerDown && timestamp >= manualScrollUntil && !hasKeyboardFocus) {
                scrollPosition = (scrollPosition + elapsed * AUTOPLAY_PIXELS_PER_MS) % loopWidth;
                viewport!.scrollLeft = scrollPosition;
                lastWrittenPosition = viewport!.scrollLeft;
            }
            updateAnimation();
        }

        function updateAnimation() {
            if (isVisible && !document.hidden) {
                if (!animationFrame) animationFrame = requestAnimationFrame(animate);
            } else {
                cancelAnimationFrame(animationFrame);
                animationFrame = 0;
                lastFrameTime = 0;
            }
        }

        const handlePointerDown = () => { isPointerDown = true; hasKeyboardFocus = false; };
        const handlePointerUp = () => { isPointerDown = false; };
        const handleFocus = (event: FocusEvent) => {
            hasKeyboardFocus = event.target instanceof HTMLElement && event.target.matches(':focus-visible');
        };
        const handleFocusOut = () => { hasKeyboardFocus = false; };
        const visibilityObserver = new IntersectionObserver(entries => {
            isVisible = entries.some(entry => entry.isIntersecting);
            updateAnimation();
        });
        visibilityObserver.observe(viewport);

        viewport.addEventListener('pointerdown', handlePointerDown);
        viewport.addEventListener('focusin', handleFocus);
        viewport.addEventListener('focusout', handleFocusOut);
        window.addEventListener('pointerup', handlePointerUp);
        window.addEventListener('pointercancel', handlePointerUp);
        window.addEventListener('blur', handlePointerUp);
        document.addEventListener('visibilitychange', updateAnimation);

        return () => {
            cancelAnimationFrame(animationFrame);
            visibilityObserver.disconnect();
            viewport.removeEventListener('pointerdown', handlePointerDown);
            viewport.removeEventListener('focusin', handleFocus);
            viewport.removeEventListener('focusout', handleFocusOut);
            window.removeEventListener('pointerup', handlePointerUp);
            window.removeEventListener('pointercancel', handlePointerUp);
            window.removeEventListener('blur', handlePointerUp);
            document.removeEventListener('visibilitychange', updateAnimation);
        };
    }, [canAutoplay, isPaused, layout.loopWidth]);

    if (!items.length) return null;

    return (
        <div className="horizontal-carousel">
            <div id={viewportId} className="carousel-viewport" ref={viewportRef}
                data-autoplay={canAutoplay} tabIndex={items.length > 1 ? 0 : undefined}
                aria-label={label + ', scroll horizontally'}>
                <div className="carousel-track">
                    {Array.from({ length: groupCount }, (_, groupIndex) => (
                        <div className="carousel-group" key={groupIndex}
                            ref={groupIndex === 0 ? firstGroupRef : undefined}
                            aria-hidden={groupIndex > 0 ? true : undefined}>
                            {items.map(item => (
                                <div className="carousel-item" key={getItemKey(item)}>
                                    {renderItem(item, groupIndex > 0)}
                                </div>
                            ))}
                        </div>
                    ))}
                </div>
            </div>
            {canAutoplay && (
                <button className="carousel-pause" type="button" aria-controls={viewportId}
                    onClick={() => setIsPaused(paused => !paused)}>
                    {isPaused ? 'Resume ' : 'Pause '}{label.toLowerCase()}
                </button>
            )}
        </div>
    );
}
