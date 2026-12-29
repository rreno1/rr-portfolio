import { Maximize2 } from 'lucide-react';
import type { Review } from './reviewData';

type ReviewCardProps = {
    review: Review;
    onOpen?: () => void;
    isDuplicate?: boolean;
};

export function ReviewCard({ review, onOpen, isDuplicate }: ReviewCardProps) {
    const author = <>
        <strong>{review.name}</strong>
        <span className={onOpen ? 'review-preview-relationship' : undefined}>{review.relationship}</span>
    </>;

    if (onOpen) {
        return (
            <button type="button" className="glass-surface review-card review-preview"
                tabIndex={isDuplicate ? -1 : undefined}
                aria-label={'Read full review by ' + review.name}
                aria-haspopup="dialog" onClick={onOpen}>
                <span className="review-preview-message">{review.message}</span>
                <span className="review-preview-footer">
                    {author}
                    <span className="center-icon review-preview-icon" aria-hidden="true"><Maximize2 size={18} /></span>
                </span>
            </button>
        );
    }

    return (
        <figure className="glass-surface review-card">
            <blockquote>{review.message}</blockquote>
            <figcaption>{author}</figcaption>
        </figure>
    );
}
