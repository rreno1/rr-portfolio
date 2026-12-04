import { useEffect, useRef, useState, type FormEvent } from 'react';
import { ArrowRight, Maximize2, X } from 'lucide-react';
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
    const [selected, setSelected] = useState<Review | null>(null);
    const dialogRef = useRef<HTMLDialogElement>(null);

    useEffect(() => {
        const dialog = dialogRef.current;
        if (selected && dialog && !dialog.open) dialog.showModal();
    }, [selected]);

    if (status !== 'ready' || !reviews.length) return null;
    return (
        <Section id="reviews" title="What people say" fullWidth>
            <HorizontalCarousel key={day} items={dailyReviews(reviews, day)} label="Reviews"
                paused={selected !== null}
                getItemKey={reviewKey}
                renderItem={(review, isDuplicate) => (
                    <button type="button" className="review-card review-preview"
                        tabIndex={isDuplicate ? -1 : undefined}
                        aria-label={'Read full review by ' + review.name}
                        aria-haspopup="dialog" onClick={() => setSelected(review)}>
                        <span className="review-preview-message">{review.message}</span>
                        <span className="review-preview-footer">
                            <strong>{review.name}</strong>
                            <span className="review-preview-relationship">{review.relationship}</span>
                            <span className="review-preview-icon" aria-hidden="true"><Maximize2 size={18} /></span>
                        </span>
                    </button>
                )}
            />
            <dialog className="review-dialog" ref={dialogRef} aria-labelledby="review-dialog-title"
                onClose={() => setSelected(null)}
                onClick={event => { if (event.target === event.currentTarget) event.currentTarget.close(); }}>
                {selected && (
                    <div className="review-dialog-content">
                        <div className="review-dialog-header">
                            <div>
                                <h2 id="review-dialog-title">{selected.name}</h2>
                                <p>{selected.relationship}</p>
                            </div>
                            <button className="review-dialog-close" type="button" aria-label="Close review"
                                onClick={() => dialogRef.current?.close()}>
                                <X size={20} aria-hidden="true" />
                            </button>
                        </div>
                        <blockquote>{selected.message}</blockquote>
                    </div>
                )}
            </dialog>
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
