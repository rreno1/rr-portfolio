import { useEffect, useState, type FormEvent } from 'react';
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
    if (!reviews.length) return null;

    const scrolling = reviews.length > 1;
    const copies = scrolling ? Math.ceil(4 / reviews.length) : 1;

    return (
        <Section id="reviews" title="What people say">
            <div className="review-window" data-scrolling={scrolling} data-paused={paused}>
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
