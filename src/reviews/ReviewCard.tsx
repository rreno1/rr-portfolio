import type { Review } from './reviewData';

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
