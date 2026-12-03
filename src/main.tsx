import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import ReviewsPage from './pages/ReviewsPage';
import './styles/global.css';
import './styles/components.css';
import './styles/sections.css';

createRoot(document.getElementById('root')!).render(
    <StrictMode>
        {document.documentElement.dataset.page === 'reviews' ? <ReviewsPage /> : <App />}
    </StrictMode>,
);
