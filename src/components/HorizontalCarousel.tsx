import { useEffect, useRef, useState, type ReactNode } from 'react';
import { frameScheduler } from '../utils/frameScheduler';

const AUTOPLAY_PIXELS_PER_MS = 0.02;
const MANUAL_SCROLL_GRACE_MS = 220;

type CarouselProps<Item> = {
    items: readonly Item[];
    label: string;
    paused?: boolean;
    autoplayPixelsPerMs?: number;
    initialDelayMs?: number;
    getItemKey: (item: Item) => string;
    renderItem: (item: Item, isDuplicate: boolean) => ReactNode;
};

export default function HorizontalCarousel<Item>({
    items, label, getItemKey, renderItem, paused = false,
    autoplayPixelsPerMs = AUTOPLAY_PIXELS_PER_MS, initialDelayMs = 0,
}: CarouselProps<Item>) {
    const viewportRef = useRef<HTMLDivElement>(null);
    const firstGroupRef = useRef<HTMLDivElement>(null);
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
            const gap = Number.parseFloat(getComputedStyle(firstGroup!.parentElement!).columnGap) || 0;
            const groupWidth = firstGroup!.getBoundingClientRect().width + gap;
            if (groupWidth <= gap) return;
            // The first half must cover the entire viewport, even on ultrawide displays.
            const repeatCount = Math.max(1, Math.ceil((viewport!.clientWidth + gap) / groupWidth));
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
        if (!viewport || !canAutoplay || !loopWidth || paused) return;

        const frame = frameScheduler(animate);
        let lastFrameTime = 0;
        let scrollPosition = viewport.scrollLeft;
        let lastWrittenPosition = scrollPosition;
        let manualScrollUntil = 0;
        let initialDelayRemaining = viewport.scrollLeft === 0 ? initialDelayMs : 0;
        let isHovered = window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
            viewport.matches(':hover');
        let isPointerDown = false;
        let hasKeyboardFocus = viewport.matches(':focus-visible') || !!viewport.querySelector(':focus-visible');
        let isVisible = false;
        const activeTouches = new Set<number>();

        function synchronizeScrollPosition() {
            scrollPosition = viewport!.scrollLeft;
            lastWrittenPosition = scrollPosition;
        }

        function pauseAfterManualScroll(timestamp = performance.now()) {
            synchronizeScrollPosition();
            manualScrollUntil = timestamp + MANUAL_SCROLL_GRACE_MS;
        }

        function updateAnimation() {
            const isInteracting = isHovered || isPointerDown || activeTouches.size > 0 || hasKeyboardFocus;
            if (isVisible && !document.hidden && !isInteracting) {
                frame.schedule();
            } else {
                frame.cancel();
                lastFrameTime = 0;
                synchronizeScrollPosition();
            }
        }

        function animate(timestamp: number) {
            const elapsed = lastFrameTime ? Math.min(timestamp - lastFrameTime, 50) : 0;
            lastFrameTime = timestamp;
            const actualPosition = viewport!.scrollLeft;

            // Respect native swipes, trackpad scrolling and momentum before resuming autoplay.
            if (Math.abs(actualPosition - lastWrittenPosition) > 0.5) {
                pauseAfterManualScroll(timestamp);
            }

            if (initialDelayRemaining > 0) {
                initialDelayRemaining -= elapsed;
            } else if (timestamp >= manualScrollUntil) {
                scrollPosition = (scrollPosition + elapsed * autoplayPixelsPerMs) % loopWidth;
                viewport!.scrollLeft = scrollPosition;
                lastWrittenPosition = viewport!.scrollLeft;
            }
            updateAnimation();
        }

        function handleManualScroll() {
            if (Math.abs(viewport!.scrollLeft - lastWrittenPosition) > 0.5) {
                pauseAfterManualScroll();
            }
        }

        function handlePointerHover(event: PointerEvent) {
            if (event.pointerType === 'touch') return;
            isHovered = event.type === 'pointerenter';
            updateAnimation();
        }

        function handlePointerPress(event: PointerEvent) {
            // Touch uses its own events so native panning cannot end the pause early.
            if (event.pointerType === 'touch') return;
            isPointerDown = event.type === 'pointerdown';
            if (isPointerDown) hasKeyboardFocus = false;
            updateAnimation();
        }

        function handleTouchStart(event: TouchEvent) {
            isHovered = false;
            hasKeyboardFocus = false;
            for (const touch of Array.from(event.changedTouches)) activeTouches.add(touch.identifier);
            updateAnimation();
        }

        function handleTouchEnd(event: TouchEvent) {
            let didReleaseTouch = false;
            for (const touch of Array.from(event.changedTouches)) {
                if (activeTouches.delete(touch.identifier)) didReleaseTouch = true;
            }
            if (!didReleaseTouch) return;
            if (activeTouches.size === 0) {
                pauseAfterManualScroll();
            }
            updateAnimation();
        }

        function handleFocus(event: FocusEvent) {
            hasKeyboardFocus = event.target instanceof HTMLElement && event.target.matches(':focus-visible');
            updateAnimation();
        }

        function handleFocusOut() {
            hasKeyboardFocus = false;
            updateAnimation();
        }

        function handleWindowBlur() {
            isPointerDown = false;
            isHovered = false;
            activeTouches.clear();
            updateAnimation();
        }

        const visibilityObserver = new IntersectionObserver(entries => {
            isVisible = entries.some(entry => entry.isIntersecting);
            updateAnimation();
        });
        visibilityObserver.observe(viewport);

        const listeners = new AbortController();
        const { signal } = listeners;
        viewport.addEventListener('pointerenter', handlePointerHover, { signal });
        viewport.addEventListener('pointerleave', handlePointerHover, { signal });
        viewport.addEventListener('pointerdown', handlePointerPress, { signal });
        viewport.addEventListener('touchstart', handleTouchStart, { passive: true, signal });
        viewport.addEventListener('scroll', handleManualScroll, { passive: true, signal });
        viewport.addEventListener('focusin', handleFocus, { signal });
        viewport.addEventListener('focusout', handleFocusOut, { signal });
        window.addEventListener('pointerup', handlePointerPress, { signal });
        window.addEventListener('pointercancel', handlePointerPress, { signal });
        window.addEventListener('touchend', handleTouchEnd, { passive: true, signal });
        window.addEventListener('touchcancel', handleTouchEnd, { passive: true, signal });
        window.addEventListener('blur', handleWindowBlur, { signal });
        document.addEventListener('visibilitychange', updateAnimation, { signal });

        return () => {
            listeners.abort();
            frame.cancel();
            visibilityObserver.disconnect();
        };
    }, [autoplayPixelsPerMs, canAutoplay, initialDelayMs, layout.loopWidth, paused]);

    if (!items.length) return null;

    return (
        <div className="horizontal-carousel">
            <div className="carousel-viewport" ref={viewportRef}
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
        </div>
    );
}
