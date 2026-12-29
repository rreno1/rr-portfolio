import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import HomePage from './pages/HomePage';
import ReviewsPage from './pages/ReviewsPage';
// The stylesheet order preserves existing visual overrides.
import './styles/coffee.css';
import './styles/reviews.css';
import './styles/global.css';
import './styles/components.css';
import './styles/sections.css';

createRoot(document.getElementById('root')!).render(
    <StrictMode>
        {document.documentElement.dataset.page === 'reviews' ? <ReviewsPage /> : <HomePage />}
    </StrictMode>,
);
