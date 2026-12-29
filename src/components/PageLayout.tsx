import type { ReactNode } from 'react';
import Navbar from './Navbar';
import Footer from './Footer';

type PageLayoutProps = {
    children: ReactNode;
    homeHref?: string;
    mainClassName?: string;
};

export default function PageLayout({ children, homeHref, mainClassName }: PageLayoutProps) {
    return (
        <>
            <a className="skip-link" href="#main">Skip to content</a>
            <Navbar homeHref={homeHref} />
            <main id="main" className={mainClassName}>{children}</main>
            <Footer />
        </>
    );
}
