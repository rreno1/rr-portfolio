import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Hero from './sections/Hero';
import About from './sections/About';
import Projects from './sections/Projects';
import Experience from './sections/Experience';
import Credentials from './sections/Credentials';
import Contact from './sections/Contact';
import { Testimonials, LeaveReview } from './sections/Reviews';
import useSmoothScroll from './hooks/useSmoothScroll';

export default function App() {
    useSmoothScroll();

    return (
        <>
            <a className="skip-link" href="#main">Skip to content</a>
            <Navbar />
            <main id="main">
                <Hero />
                <About />
                <Projects />
                <Experience />
                <Testimonials />
                <Credentials />
                <LeaveReview />
                <Contact />
            </main>
            <Footer />
        </>
    );
}
