import { useEffect, useRef, useState, type FormEvent } from 'react';
import { useReducedMotion } from 'motion/react';
import Section from '../components/Section';
import Reveal from '../components/Reveal';
import { reviewEmail } from '../content';

type Review = { name: string; relationship: string; message: string };

function isReview(value: unknown): value is Review {
    if (typeof value !== 'object' || value === null) return false;
    const item = value as Record<string, unknown>;
    return ['name', 'relationship', 'message'].every(key => typeof item[key] === 'string');
}

export function Testimonials() {
    const [paused, setPaused] = useState(false);
    const [reviews, setReviews] = useState<Review[]>([]);
    const reviewWindow = useRef<HTMLDivElement>(null);
    const [viewportWidth, setViewportWidth] = useState(0);
    const reducedMotion = useReducedMotion();
    const scrolling = reviews.length > 1;
    // Keep a complete loop wider than the viewport, including ultrawide displays.
    const minimumCards = Math.max(4, Math.ceil(viewportWidth / 316) + 1);
    const copies = scrolling ? Math.ceil(minimumCards / reviews.length) : 1;

    useEffect(() => {
        const controller = new AbortController();
        fetch('./reviews.json', { signal: controller.signal, cache: 'no-cache' })
            .then(response => response.ok ? response.json() : [])
            .then((data: unknown) => {
                if (!controller.signal.aborted && Array.isArray(data)) {
                    setReviews(data.filter(isReview));
                }
            })
            .catch(() => { /* Leave the section hidden if review data is unavailable. */ });
        return () => controller.abort();
    }, []);
    useEffect(() => {
        const viewport = reviewWindow.current;
        if (!viewport) return;
        const measure = () => setViewportWidth(viewport.clientWidth);
        measure();
        const observer = new ResizeObserver(measure);
        observer.observe(viewport);
        return () => observer.disconnect();
    }, [reviews.length]);

    useEffect(() => {
        const viewport = reviewWindow.current;
        if (!viewport || !scrolling || paused || reducedMotion) return;

        let frame = 0;
        let lastTime = 0;
        let position = viewport.scrollLeft;
        let lastWritten = position;
        let manualUntil = 0;
        let pointerActive = false;
        const startInteraction = () => { pointerActive = true; };
        const endInteraction = () => { pointerActive = false; };

        function advance(now: number) {
            const elapsed = lastTime ? Math.min(now - lastTime, 50) : 0;
            lastTime = now;
            const actual = viewport!.scrollLeft;
            // Let native swipe, scrollbar and trackpad movement take precedence.
            if (Math.abs(actual - lastWritten) > 0.5) {
                position = actual;
                lastWritten = actual;
                manualUntil = now + 180;
            }
            if (!pointerActive && now >= manualUntil) {
                const track = viewport!.firstElementChild;
                const first = track?.children[0];
                const repeat = track?.children[copies];
                const loopWidth = first && repeat
                    ? repeat.getBoundingClientRect().left - first.getBoundingClientRect().left
                    : 0;
                if (loopWidth > 0 && viewport!.scrollWidth - viewport!.clientWidth >= loopWidth) {
                    position = (position + elapsed * 0.02) % loopWidth;
                    viewport!.scrollLeft = position;
                    lastWritten = viewport!.scrollLeft;
                }
            }
            frame = requestAnimationFrame(advance);
        }

        viewport.addEventListener('pointerdown', startInteraction);
        window.addEventListener('pointerup', endInteraction);
        window.addEventListener('pointercancel', endInteraction);
        window.addEventListener('blur', endInteraction);
        frame = requestAnimationFrame(advance);
        return () => {
            cancelAnimationFrame(frame);
            viewport.removeEventListener('pointerdown', startInteraction);
            window.removeEventListener('pointerup', endInteraction);
            window.removeEventListener('pointercancel', endInteraction);
            window.removeEventListener('blur', endInteraction);
        };
    }, [copies, paused, reducedMotion, scrolling]);

    if (!reviews.length) return null;

    return (
        <Section id="reviews" title="What people say">
            <div className="review-window" ref={reviewWindow} data-scrolling={scrolling}
                data-lenis-prevent-horizontal="" tabIndex={scrolling ? 0 : undefined}
                aria-label="Reviews, scroll horizontally">
                <div className="review-track">
                    {Array.from({ length: scrolling ? copies * 2 : 1 }, (_, copy) => (
                        <div className={'review-group' + (copy ? ' review-duplicate' : '')}
                            key={copy} aria-hidden={copy > 0 ? true : undefined}>
                            {reviews.map((review, index) => (
                                <figure className="review-card" key={index}>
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
            {scrolling && (
                <button className="review-pause" type="button" onClick={() => setPaused(value => !value)}>
                    {paused ? 'Resume reviews' : 'Pause reviews'}
                </button>
            )}
        </Section>
    );
}

export function LeaveReview() {
    function openEmail(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        const form = new FormData(event.currentTarget);
        const body = [
            'Name: ' + form.get('name'),
            'Relationship: ' + form.get('relationship'),
            '',
            String(form.get('message')),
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
                <form className="review-form" onSubmit={openEmail}>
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
                        <span>I agree to have my name and review published after approval.</span>
                    </label>
                    <button className="button primary" type="submit">Send review via email</button>
                    <p className="review-note">Your email app will open with the recipient and review already filled in. Simply send the prepared message.</p>
                </form>
            </Reveal>
        </Section>
    );
}
