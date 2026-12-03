import { useMemo, useState } from 'react';
import { ArrowLeft, Search } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { LeaveReview, ReviewCard } from '../sections/Reviews';
import { reviewKey, useReviews } from '../hooks/useReviews';
import '../styles/reviews.css';

const PAGE_SIZE = 12;

export default function ReviewsPage() {
    const { reviews, status } = useReviews();
    const [query, setQuery] = useState('');
    const [relationship, setRelationship] = useState('');
    const [order, setOrder] = useState<'newest' | 'oldest'>('newest');
    const [limit, setLimit] = useState(PAGE_SIZE);
    const relationships = useMemo(() => [...new Map(reviews.map(review =>
        [review.relationship.trim().toLowerCase(), review.relationship.trim()])).entries()]
        .sort((a, b) => a[1].localeCompare(b[1])), [reviews]);
    const filtered = useMemo(() => {
        const term = query.trim().toLowerCase();
        const result = reviews.filter(review =>
            (!relationship || review.relationship.trim().toLowerCase() === relationship) &&
            (!term || [review.name, review.relationship, review.message].some(value => value.toLowerCase().includes(term))));
        return order === 'newest' ? result.reverse() : result;
    }, [reviews, query, relationship, order]);

    return (
        <>
            <a className="skip-link" href="#main">Skip to content</a>
            <Navbar homeHref="/" />
            <main id="main" className="portfolio-content">
                <div className="portfolio-sections" id="top">
                    <section className="reviews-directory shell" aria-labelledby="reviews-heading">
                        <a className="review-text-link" href="/"><ArrowLeft size={16} aria-hidden="true" /> Back to home</a>
                        <header className="reviews-page-heading">
                            <h1 id="reviews-heading">What people say.</h1>
                            <p>Thoughts and experiences shared by people I've worked with, taught, and collaborated with.</p>
                        </header>
                        {status === 'loading' && <p role="status">Loading reviews…</p>}
                        {status === 'error' && <p role="alert">Reviews could not be loaded. Please refresh to try again.</p>}
                        {status === 'ready' && (
                            <>
                                <div className="reviews-controls">
                                    <label className="reviews-search">
                                        <Search size={18} aria-hidden="true" />
                                        <input type="search" aria-label="Search reviews" placeholder="Search reviews…" value={query}
                                            onChange={event => { setQuery(event.target.value); setLimit(PAGE_SIZE); }} />
                                    </label>
                                    <select aria-label="Sort reviews" value={order}
                                        onChange={event => { setOrder(event.target.value === 'oldest' ? 'oldest' : 'newest'); setLimit(PAGE_SIZE); }}>
                                        <option value="newest">Newest added</option>
                                        <option value="oldest">Oldest added</option>
                                    </select>
                                </div>
                                <div className="reviews-filters" role="group" aria-label="Filter by relationship">
                                    <button type="button" aria-pressed={relationship === ''} onClick={() => { setRelationship(''); setLimit(PAGE_SIZE); }}>All reviews</button>
                                    {relationships.map(([value, label]) => (
                                        <button key={value} type="button" aria-pressed={relationship === value}
                                            onClick={() => { setRelationship(value); setLimit(PAGE_SIZE); }}>{label}</button>
                                    ))}
                                </div>
                                <p className="reviews-count" role="status">Showing {Math.min(limit, filtered.length)} of {filtered.length} {filtered.length === 1 ? 'review' : 'reviews'}{filtered.length !== reviews.length ? ' · ' + reviews.length + ' total' : ''}</p>
                                {filtered.length ? (
                                    <div className="reviews-masonry">
                                        {filtered.slice(0, limit).map(review => <ReviewCard key={reviewKey(review)} review={review} />)}
                                    </div>
                                ) : (
                                    <p className="reviews-empty">{reviews.length ? 'No reviews match your search.' : 'No published reviews yet.'}</p>
                                )}
                                {limit < filtered.length && (
                                    <div className="review-more"><button className="button secondary" type="button" onClick={() => setLimit(value => value + PAGE_SIZE)}>Load more reviews</button></div>
                                )}
                            </>
                        )}
                    </section>
                    <LeaveReview />
                </div>
            </main>
            <Footer />
        </>
    );
}
