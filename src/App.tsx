import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Hero from './sections/Hero';
import About from './sections/About';
import Projects from './sections/Projects';
import Experience from './sections/Experience';
import Credentials from './sections/Credentials';
import Contact from './sections/Contact';
import { ReviewCarousel, LeaveReview } from './sections/Reviews';

export default function App() {
    return (
        <>
            <a className="skip-link" href="#main">Skip to content</a>
            <Navbar />
            <main id="main">
                <Hero />
                <div className="portfolio-content">
                    <div className="portfolio-sections">
                        <About />
                        <Projects />
                        <Experience />
                        <ReviewCarousel />
                        <Credentials />
                        <LeaveReview />
                        <Contact />
                    </div>
                </div>
            </main>
            <Footer />
        </>
    );
}
