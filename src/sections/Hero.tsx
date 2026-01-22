import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Typewriter from 'typewriter-effect';
import heroBg from '../assets/hero.png';
import heroStone from '../assets/hero-stone-texture.png';
import heroArch from '../assets/hero-architectural.png';

const backgroundImages = [heroBg, heroStone, heroArch];

const Hero = () => {
    const [currentBgIndex, setCurrentBgIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentBgIndex((prevIndex) => (prevIndex + 1) % backgroundImages.length);
        }, 5000);

        return () => clearInterval(interval);
    }, []);

    return (
        <section id="home" className="relative h-screen w-full overflow-hidden flex items-center justify-center">
            {/* Background Image with Parallax Scale & Crossfade */}
            <AnimatePresence mode="popLayout">
                <motion.div
                    key={currentBgIndex}
                    initial={{ opacity: 0, scale: 1.1 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                    className="absolute inset-0 w-full h-full"
                >
                    <img
                        src={backgroundImages[currentBgIndex]}
                        alt="Luxury Stone Texture"
                        className="w-full h-full object-cover"
                    />
                    {/* Cinematic Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/20 to-black/60" />
                </motion.div>
            </AnimatePresence>

            {/* Content */}
            <div className="relative z-10 container mx-auto px-4 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
                    className="max-w-5xl mx-auto"
                >
                    <h1 className="text-4xl md:text-7xl lg:text-8xl font-serif text-white font-medium mb-6 md:mb-8 leading-[1.1] tracking-tight min-h-[160px] md:min-h-[240px] flex flex-col justify-center">
                        <span className="block text-brand-accent/90 italic font-light">
                            <Typewriter
                                options={{
                                    strings: [
                                        'Design preciso',
                                        'Sofisticação natural',
                                        'Exclusividade única',
                                    ],
                                    autoStart: true,
                                    loop: true,
                                    delay: 75,
                                    deleteSpeed: 50,
                                }}
                            />
                        </span>
                        <span className="block text-white">esculpido em pedra.</span>
                    </h1>

                    <p className="text-base md:text-2xl text-white/80 mb-10 md:mb-12 font-light tracking-wide max-w-2xl mx-auto leading-relaxed mix-blend-screen px-4">
                        Revestimentos exclusivos que transformam arquitetura em legado.
                    </p>

                    <div className="flex flex-row md:flex-row items-center justify-center gap-4 md:gap-6">
                        <a
                            href="#contact"
                            className="group px-6 py-3 md:px-8 md:py-4 bg-brand-accent/90 backdrop-blur-sm text-white rounded-none font-medium tracking-[0.2em] text-[10px] md:text-sm uppercase hover:bg-white hover:text-brand-dark transition-all duration-500 ease-out border border-transparent hover:border-white w-auto"
                        >
                            Fale com um especialista
                        </a>
                        <a
                            href="#solutions"
                            className="group px-6 py-3 md:px-8 md:py-4 border border-white/30 backdrop-blur-sm text-white rounded-none font-medium tracking-[0.2em] text-[10px] md:text-sm uppercase hover:bg-white hover:text-brand-dark transition-all duration-500 ease-out w-auto"
                        >
                            Explorar Soluções
                        </a>
                    </div>
                </motion.div>
            </div>

            {/* Elegant Scroll indicator - Hidden on mobile */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5, duration: 1 }}
                className="hidden md:flex absolute bottom-12 left-1/2 transform -translate-x-1/2 flex-col items-center gap-2"
            >
                <span className="text-[10px] uppercase tracking-[0.3em] text-white/50">Scroll</span>
                <div className="w-[1px] h-12 bg-gradient-to-b from-white/50 to-transparent"></div>
            </motion.div>
        </section>
    );
};

export default Hero;
