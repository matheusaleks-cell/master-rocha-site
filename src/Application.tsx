import { useEffect } from 'react';
import Lenis from '@studio-freight/lenis';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Hero from './sections/Hero';
import About from './sections/About';
import Solutions from './sections/Solutions';
import Portfolio from './sections/Portfolio';
import Features from './sections/Features';
import Architects from './sections/Architects';
import Contact from './sections/Contact';
import FloatingWhatsApp from './components/FloatingWhatsApp';

export function App() {
    useEffect(() => {
        const lenis = new Lenis({
            duration: 1.2,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            touchMultiplier: 2,
        });

        function raf(time: number) {
            lenis.raf(time);
            requestAnimationFrame(raf);
        }

        requestAnimationFrame(raf);

        return () => {
            lenis.destroy();
        };
    }, []);

    return (
        <div className="font-sans antialiased text-brand-text bg-brand-light selection:bg-brand-accent/30 selection:text-brand-dark">
            <Navbar />
            <main className="relative z-10 bg-brand-light">
                <Hero />
                <About />
                <Solutions />
                <Portfolio />
                <Features />
                <Architects />
                <Contact />
            </main>
            <Footer />
            <FloatingWhatsApp />
        </div>
    );
}
