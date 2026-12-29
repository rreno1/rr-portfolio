import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Maximize2, X } from 'lucide-react';
import HorizontalCarousel from '../components/HorizontalCarousel';
import Section from '../components/Section';
import { dailyReviews, reviewKey, type Review } from './reviewData';
import { useManilaDay, useReviews } from './useReviews';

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
