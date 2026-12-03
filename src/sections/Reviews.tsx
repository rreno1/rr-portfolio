import { useEffect, useRef, useState, type FormEvent } from 'react';
import Section from '../components/Section';
import Reveal from '../components/Reveal';
import { reviewEmail } from '../content';

type Review = { name: string; relationship: string; message: string };

const REVIEW_CARD_STEP = 316;
const AUTOPLAY_PIXELS_PER_MS = 0.02;
const MANUAL_SCROLL_GRACE_MS = 220;

function isReview(value: unknown): value is Review {
    if (typeof value !== 'object' || value === null) return false;
    const review = value as Record<string, unknown>;
    return ['name', 'relationship', 'message'].every(key => typeof review[key] === 'string');
}

export function ReviewCarousel() {
    const [reviews, setReviews] = useState<Review[]>([]);
    const [isPaused, setIsPaused] = useState(false);
    const [viewportWidth, setViewportWidth] = useState(0);
    const [prefersReducedMotion, setPrefersReducedMotion] = useState(
        () => window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    );
    const viewportRef = useRef<HTMLDivElement>(null);
    const trackRef = useRef<HTMLDivElement>(null);
    const canAutoplay = reviews.length > 1 && !prefersReducedMotion;
    const minimumCards = Math.ceil(viewportWidth / Math.min(REVIEW_CARD_STEP, Math.max(1, viewportWidth - 36))) + 1;
    const repeatCount = canAutoplay ? Math.max(1, Math.ceil(minimumCards / reviews.length)) : 1;

    useEffect(() => {
        const controller = new AbortController();
        fetch('./reviews.json', { signal: controller.signal, cache: 'no-cache' })
            .then(response => response.ok ? response.json() : [])
            .then((data: unknown) => {
                if (!controller.signal.aborted && Array.isArray(data)) {
                    setReviews(data.filter(isReview));
                }
            })
            .catch(() => { /* Hide the section when review data is unavailable. */ });
        return () => controller.abort();
    }, []);

    useEffect(() => {
        const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
        const updatePreference = () => setPrefersReducedMotion(preference.matches);
        preference.addEventListener('change', updatePreference);
        return () => preference.removeEventListener('change', updatePreference);
    }, []);

    useEffect(() => {
        const viewport = viewportRef.current;
        if (!viewport) return;
        const measureViewport = () => setViewportWidth(viewport.clientWidth);
        const observer = new ResizeObserver(measureViewport);
        observer.observe(viewport);
        measureViewport();
        return () => observer.disconnect();
    }, [reviews.length]);

    useEffect(() => {
        const viewport = viewportRef.current;
        const track = trackRef.current;
        if (!viewport || !track || !canAutoplay || isPaused) return;

        let animationFrame = 0;
        let lastFrameTime = 0;
        let scrollPosition = viewport.scrollLeft;
        let lastWrittenPosition = scrollPosition;
        let manualScrollUntil = 0;
        let isPointerDown = false;
        let isVisible = false;
        let loopWidth = 0;

        // Measure only on resize or when the repeated groups change.
        function measureLoop() {
            const firstGroup = track!.children[0];
            const repeatedGroup = track!.children[repeatCount];
            const width = firstGroup && repeatedGroup
                ? repeatedGroup.getBoundingClientRect().left - firstGroup.getBoundingClientRect().left
                : 0;
            loopWidth = width > 0 && track!.scrollWidth - viewport!.clientWidth >= width - 1 ? width : 0;
            updateAnimation();
        }

        function animate(timestamp: number) {
            animationFrame = 0;
            const elapsed = lastFrameTime ? Math.min(timestamp - lastFrameTime, 50) : 0;
            lastFrameTime = timestamp;
            const actualPosition = viewport!.scrollLeft;

            if (Math.abs(actualPosition - lastWrittenPosition) > 0.5) {
                scrollPosition = actualPosition;
                lastWrittenPosition = actualPosition;
                manualScrollUntil = timestamp + MANUAL_SCROLL_GRACE_MS;
            }

            if (!isPointerDown && timestamp >= manualScrollUntil && loopWidth > 0) {
                scrollPosition = (scrollPosition + elapsed * AUTOPLAY_PIXELS_PER_MS) % loopWidth;
                viewport!.scrollLeft = scrollPosition;
                lastWrittenPosition = viewport!.scrollLeft;
            }
            updateAnimation();
        }

        function updateAnimation() {
            if (isVisible && !document.hidden && loopWidth > 0) {
                if (!animationFrame) animationFrame = requestAnimationFrame(animate);
            } else {
                cancelAnimationFrame(animationFrame);
                animationFrame = 0;
                lastFrameTime = 0;
            }
        }

        const handlePointerDown = () => { isPointerDown = true; };
        const handlePointerUp = () => { isPointerDown = false; };
        const visibilityObserver = new IntersectionObserver(entries => {
            isVisible = entries.some(entry => entry.isIntersecting);
            updateAnimation();
        });
        const sizeObserver = new ResizeObserver(measureLoop);
        sizeObserver.observe(viewport);
        sizeObserver.observe(track);
        visibilityObserver.observe(viewport);
        measureLoop();

        viewport.addEventListener('pointerdown', handlePointerDown);
        window.addEventListener('pointerup', handlePointerUp);
        window.addEventListener('pointercancel', handlePointerUp);
        window.addEventListener('blur', handlePointerUp);
        document.addEventListener('visibilitychange', updateAnimation);

        return () => {
            cancelAnimationFrame(animationFrame);
            visibilityObserver.disconnect();
            sizeObserver.disconnect();
            viewport.removeEventListener('pointerdown', handlePointerDown);
            window.removeEventListener('pointerup', handlePointerUp);
            window.removeEventListener('pointercancel', handlePointerUp);
            window.removeEventListener('blur', handlePointerUp);
            document.removeEventListener('visibilitychange', updateAnimation);
        };
    }, [canAutoplay, isPaused, repeatCount, reviews.length]);

    if (!reviews.length) return null;

    return (
        <Section id="reviews" title="What people say">
            <div className="review-window" ref={viewportRef} data-scrolling={canAutoplay}
                tabIndex={reviews.length > 1 ? 0 : undefined} aria-label="Reviews, scroll horizontally">
                <div className="review-track" ref={trackRef}>
                    {Array.from({ length: canAutoplay ? repeatCount * 2 : 1 }, (_, groupIndex) => (
                        <div className="review-group" key={groupIndex}
                            aria-hidden={groupIndex > 0 ? true : undefined}>
                            {reviews.map(review => (
                                <figure className="review-card" key={review.name + review.message}>
                                    <blockquote>{review.message}</blockquote>
                                    <figcaption>
                                        <strong>{review.name}</strong>
                                        <span>{review.relationship}</span>
                                    </figcaption>
                                </figure>
                            ))}
                        </div>
                    ))}
                </div>
            </div>
            {canAutoplay && (
                <button className="review-pause" type="button" onClick={() => setIsPaused(paused => !paused)}>
                    {isPaused ? 'Resume reviews' : 'Pause reviews'}
                </button>
            )}
        </Section>
    );
}

export function LeaveReview() {
    function openReviewEmail(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        const reviewForm = new FormData(event.currentTarget);
        const body = [
            'Name: ' + reviewForm.get('name'),
            'Relationship: ' + reviewForm.get('relationship'),
            '',
            String(reviewForm.get('message')),
            '',
            'I agree to the publication of my name, relationship and review on ritzreno.online after approval.',
        ].join('\n');
        window.location.href = 'mailto:' + reviewEmail +
            '?subject=' + encodeURIComponent('Portfolio review') +
            '&body=' + encodeURIComponent(body);
    }

    return (
        <Section id="leave-review" title="Leave a review">
            <Reveal>
                <p className="review-intro">Worked with me before? I’d love to hear about your experience.</p>
                <form className="review-form" onSubmit={openReviewEmail}>
                    <div className="review-fields">
                        <label>
                            Your name
                            <input name="name" autoComplete="name" maxLength={100} required />
                        </label>
                        <label>
                            How we know each other
                            <input name="relationship" placeholder="Client, former student, colleague..." maxLength={100} required />
                        </label>
                    </div>
                    <label>
                        Your review
                        <textarea name="message" rows={5} maxLength={1000} required />
                    </label>
                    <label className="review-consent">
                        <input type="checkbox" required />
                        <span>I agree to have my name, relationship and review published after approval.</span>
                    </label>
                    <button className="button primary" type="submit">Send review via email</button>
                    <p className="review-note">Your email app will open with the recipient and review already filled in. Simply send the prepared message.</p>
                </form>
            </Reveal>
        </Section>
    );
}
