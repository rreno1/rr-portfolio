import PageLayout from '../components/PageLayout';
import Hero from '../sections/Hero';
import About from '../sections/About';
import Projects from '../sections/Projects';
import Experience from '../sections/Experience';
import Credentials from '../sections/Credentials';
import Contact from '../sections/Contact';
import { ReviewCarousel } from '../reviews/ReviewCarousel';
import { ReviewForm } from '../reviews/ReviewForm';

export default function HomePage() {
    return (
        <PageLayout>
            <Hero />
            <div className="portfolio-content">
                <div className="portfolio-sections">
                    <About />
                    <Projects />
                    <Experience />
                    <ReviewCarousel />
                    <Credentials />
                    <ReviewForm />
                    <Contact />
                </div>
            </div>
        </PageLayout>
    );
}
