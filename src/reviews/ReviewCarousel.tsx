import { useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { Dialog, DialogClose } from '../components/Dialog';
import { ReviewCard } from './ReviewCard';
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
                    <ReviewCard review={review} isDuplicate={isDuplicate} onOpen={() => setSelected(review)} />
                )}
            />
            <Dialog className="glass-surface review-dialog" ref={dialogRef} aria-labelledby="review-dialog-title"
                onClose={() => setSelected(null)}>
                {selected && (
                    <div className="review-dialog-content">
                        <div className="review-dialog-header">
                            <div>
                                <h2 id="review-dialog-title">{selected.name}</h2>
                                <p>{selected.relationship}</p>
                            </div>
                            <DialogClose className="review-dialog-close" label="Close review" />
                        </div>
                        <blockquote>{selected.message}</blockquote>
                    </div>
                )}
            </Dialog>
            <div className="review-more shell">
                <a className="review-text-link" href="/reviews/">View more reviews <ArrowRight size={16} aria-hidden="true" /></a>
            </div>
        </Section>
    );
}
