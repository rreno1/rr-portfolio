import { useEffect, useState } from 'react';

export type Review = { name: string; relationship: string; message: string };
export const reviewKey = (review: Review) => JSON.stringify([review.name, review.relationship, review.message]);
const DAY_MS = 86_400_000;
const MANILA_OFFSET_MS = 8 * 3_600_000;
export const manilaDay = (now = Date.now()) => Math.floor((now + MANILA_OFFSET_MS) / DAY_MS);

export function dailyReviews(reviews: readonly Review[], day: number): Review[] {
    const count = reviews.length;
    if (count <= 10) return [...reviews];
    const start = ((day * 10 % count) + count) % count;
    return Array.from({ length: 10 }, (_, i) => reviews[(start + i) % count]);
}

function isReview(value: unknown): value is Review {
    if (typeof value !== 'object' || value === null) return false;
    const review = value as Record<string, unknown>;
    return ['name', 'relationship', 'message'].every(key => typeof review[key] === 'string' && (review[key] as string).trim().length > 0);
}

export function useReviews() {
    const [reviews, setReviews] = useState<Review[]>([]);
    const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading');
    useEffect(() => {
        const controller = new AbortController();
        fetch('/reviews.json', { signal: controller.signal, cache: 'no-cache' })
            .then(response => {
                if (!response.ok) throw new Error('Reviews unavailable');
                return response.json() as Promise<unknown>;
            })
            .then(data => {
                if (!Array.isArray(data)) throw new Error('Invalid reviews');
                if (controller.signal.aborted) return;
                setReviews([...new Map(data.filter(isReview).map(review => [reviewKey(review), review])).values()]);
                setStatus('ready');
            })
            .catch(() => { if (!controller.signal.aborted) setStatus('error'); });
        return () => controller.abort();
    }, []);
    return { reviews, status };
}

export function useManilaDay() {
    const [day, setDay] = useState(manilaDay);
    useEffect(() => {
        let timer: number;
        function sync() {
            window.clearTimeout(timer);
            const now = Date.now();
            const current = manilaDay(now);
            setDay(current);
            timer = window.setTimeout(sync, (current + 1) * DAY_MS - MANILA_OFFSET_MS - now + 50);
        }
        sync();
        document.addEventListener('visibilitychange', sync);
        window.addEventListener('focus', sync);
        return () => {
            window.clearTimeout(timer);
            document.removeEventListener('visibilitychange', sync);
            window.removeEventListener('focus', sync);
        };
    }, []);
    return day;
}
