import { motion } from 'framer-motion';
import aboutImage from '../assets/about.png';

const About = () => {
    return (
        <section id="about" className="py-24 bg-brand-light overflow-hidden">
            <div className="container mx-auto px-4 md:px-6">
                <div className="flex flex-col lg:flex-row items-center gap-16">

                    {/* Text Content */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                        className="lg:w-1/2"
                    >
                        <h4 className="text-brand-accent uppercase tracking-widest text-sm font-bold mb-4">Sobre a Master Rocha</h4>
                        <h2 className="text-4xl md:text-5xl font-serif text-brand-dark font-bold mb-8 leading-tight">
                            A Essência do Design <br /> em Pedra Natural
                        </h2>

                        <div className="text-brand-text/80 space-y-6 text-lg leading-relaxed font-light">
                            <p>
                                A Master Rocha é especializada em revestimentos e soluções em pedras naturais e superfícies selecionadas, unindo estética, resistência e alto padrão de acabamento.
                            </p>
                            <p>
                                Atendemos arquitetos, construtoras e clientes finais em todo o estado de São Paulo, oferecendo um atendimento consultivo, técnico e totalmente personalizado — do conceito à execução.
                            </p>
                            <p>
                                Cada projeto é tratado como único. Nosso compromisso é transformar ideias em ambientes sofisticados, funcionais e duráveis.
                            </p>
                        </div>

                        <div className="mt-10">
                            <div className="w-24 h-[2px] bg-brand-accent"></div>
                        </div>
                    </motion.div>

                    {/* Image */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                        className="lg:w-1/2 relative"
                    >
                        <div className="relative z-10">
                            <img
                                src={aboutImage}
                                alt="Craftsmanship in Stone"
                                className="w-full h-auto rounded-sm shadow-2xl clip-image-right"
                            />
                        </div>
                        {/* Decorative element */}
                        <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-brand-accent/10 rounded-full z-0 pointer-events-none"></div>
                    </motion.div>

                </div>
            </div>
        </section>
    );
};

export default About;
