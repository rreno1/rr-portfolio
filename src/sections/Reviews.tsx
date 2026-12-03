import { type FormEvent } from 'react';
import { ArrowRight } from 'lucide-react';
import HorizontalCarousel from '../components/HorizontalCarousel';
import Section from '../components/Section';
import Reveal from '../components/Reveal';
import { reviewEmail } from '../content';
import { dailyReviews, reviewKey, useManilaDay, useReviews, type Review } from '../hooks/useReviews';

export function ReviewCard({ review }: { review: Review }) {
    return (
        <figure className="review-card">
            <blockquote>{review.message}</blockquote>
            <figcaption>
                <strong>{review.name}</strong>
                <span>{review.relationship}</span>
            </figcaption>
        </figure>
    );
}

export function ReviewCarousel() {
    const { reviews, status } = useReviews();
    const day = useManilaDay();
    if (status !== 'ready' || !reviews.length) return null;
    return (
        <Section id="reviews" title="What people say" fullWidth>
            <HorizontalCarousel key={day} items={dailyReviews(reviews, day)} label="Reviews"
                getItemKey={reviewKey}
                renderItem={review => <ReviewCard review={review} />}
            />
            <div className="review-more shell">
                <a className="review-text-link" href="/reviews/">View more reviews <ArrowRight size={16} aria-hidden="true" /></a>
            </div>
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
