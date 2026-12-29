import { useEffect, useState } from 'react';
import { DAY_MS, MANILA_OFFSET_MS, isReview, manilaDay, reviewKey, type Review } from './reviewData';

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
        const listeners = new AbortController();
        document.addEventListener('visibilitychange', sync, { signal: listeners.signal });
        window.addEventListener('focus', sync, { signal: listeners.signal });
        return () => {
            window.clearTimeout(timer);
            listeners.abort();
        };
    }, []);
    return day;
}
