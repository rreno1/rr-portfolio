import { useEffect, useState, type FormEvent } from 'react';
import HorizontalCarousel from '../components/HorizontalCarousel';
import Section from '../components/Section';
import Reveal from '../components/Reveal';
import { reviewEmail } from '../content';

type Review = { name: string; relationship: string; message: string };

function isReview(value: unknown): value is Review {
    if (typeof value !== 'object' || value === null) return false;
    const review = value as Record<string, unknown>;
    return ['name', 'relationship', 'message'].every(key => typeof review[key] === 'string');
}

export function ReviewCarousel() {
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
            .catch(() => { /* Hide the section when review data is unavailable. */ });
        return () => controller.abort();
    }, []);


    if (!reviews.length) return null;

    return (
        <Section id="reviews" title="What people say" fullWidth>
            <HorizontalCarousel items={reviews} label="Reviews" className="review-carousel"
                getItemKey={review => review.name + review.message}
                renderItem={review => (
                    <figure className="review-card">
                        <blockquote>{review.message}</blockquote>
                        <figcaption>
                            <strong>{review.name}</strong>
                            <span>{review.relationship}</span>
                        </figcaption>
                    </figure>
                )}
            />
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
