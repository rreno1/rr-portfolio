export type Review = { name: string; relationship: string; message: string };
export const reviewKey = (review: Review) => JSON.stringify([review.name, review.relationship, review.message]);
export const DAY_MS = 86_400_000;
export const MANILA_OFFSET_MS = 8 * 3_600_000;
export const manilaDay = (now = Date.now()) => Math.floor((now + MANILA_OFFSET_MS) / DAY_MS);

export function dailyReviews(reviews: readonly Review[], day: number): Review[] {
    const count = reviews.length;
    if (count <= 10) return [...reviews];
    const start = ((day * 10 % count) + count) % count;
    return Array.from({ length: 10 }, (_, i) => reviews[(start + i) % count]);
}

export function isReview(value: unknown): value is Review {
    if (typeof value !== 'object' || value === null) return false;
    const review = value as Record<string, unknown>;
    return ['name', 'relationship', 'message'].every(key => typeof review[key] === 'string' && (review[key] as string).trim().length > 0);
}
