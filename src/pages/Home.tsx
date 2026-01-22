import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Hero from '../sections/Hero';
import About from '../sections/About';
import Solutions from '../sections/Solutions';
import Portfolio from '../sections/Portfolio';
import Features from '../sections/Features';
import Architects from '../sections/Architects';
import Contact from '../sections/Contact';
import FloatingWhatsApp from '../components/FloatingWhatsApp';

const Home = () => {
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
};

export default Home;
