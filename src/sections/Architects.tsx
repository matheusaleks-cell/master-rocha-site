import { motion } from 'framer-motion';
import { Layers, Headphones, Box, ArrowRight } from 'lucide-react';
import architectImg from '../assets/architect-woman.png';

const Architects = () => {
    return (
        <section id="architects" className="py-24 bg-brand-light relative">
            <div className="container mx-auto px-4 md:px-6">
                <div className="relative flex flex-col md:flex-row items-end justify-between mb-16 gap-6 z-10">
                    <div>
                        <h4 className="text-brand-accent uppercase tracking-widest text-sm font-bold mb-3">Parceria Exclusiva</h4>
                        <h2 className="text-3xl md:text-5xl font-serif text-brand-dark font-medium">Área do Arquiteto</h2>
                    </div>
                    <p className="md:max-w-md text-brand-text/70 leading-relaxed text-right md:text-right">
                        Recursos dedicados para especificar com confiança e garantir o resultado perfeito para seus projetos.
                    </p>
                </div>

                {/* Overlapping Architect Image */}
                <div className="absolute top-0 right-0 hidden lg:block opacity-10 pointer-events-none mix-blend-multiply">
                    <img
                        src={architectImg}
                        alt="Arquiteta Parceira"
                        className="h-[600px] w-auto object-contain -mt-32 mr-[-100px]"
                    />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* Feature 1 */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="bg-white p-8 md:p-10 border border-brand-soft hover:border-brand-accent/30 transition-all duration-300 group cursor-pointer"
                    >
                        <div className="w-14 h-14 bg-brand-light rounded-sm flex items-center justify-center text-brand-accent mb-6 group-hover:bg-brand-accent group-hover:text-white transition-colors duration-300">
                            <Layers className="w-7 h-7" />
                        </div>
                        <h3 className="text-xl font-serif text-brand-dark mb-3">Biblioteca de Texturas</h3>
                        <p className="text-brand-text/70 mb-6 text-sm leading-relaxed">
                            Acesso a texturas em alta resolução dos nossos materiais para renderização realista em seus projetos 3D.
                        </p>
                        <span className="inline-flex items-center text-xs font-bold uppercase tracking-widest text-brand-accent group-hover:gap-2 transition-all">
                            Baixar Assets <ArrowRight className="w-3 h-3 ml-1" />
                        </span>
                    </motion.div>

                    {/* Feature 2 */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="bg-white p-8 md:p-10 border border-brand-soft hover:border-brand-accent/30 transition-all duration-300 group cursor-pointer"
                    >
                        <div className="w-14 h-14 bg-brand-light rounded-sm flex items-center justify-center text-brand-accent mb-6 group-hover:bg-brand-accent group-hover:text-white transition-colors duration-300">
                            <Headphones className="w-7 h-7" />
                        </div>
                        <h3 className="text-xl font-serif text-brand-dark mb-3">Suporte Técnico</h3>
                        <p className="text-brand-text/70 mb-6 text-sm leading-relaxed">
                            Consultoria especializada para detalhamento técnico, especificações de instalação e manutenção.
                        </p>
                        <span className="inline-flex items-center text-xs font-bold uppercase tracking-widest text-brand-accent group-hover:gap-2 transition-all">
                            Falar com Técnico <ArrowRight className="w-3 h-3 ml-1" />
                        </span>
                    </motion.div>

                    {/* Feature 3 */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3 }}
                        className="bg-white p-8 md:p-10 border border-brand-soft hover:border-brand-accent/30 transition-all duration-300 group cursor-pointer"
                    >
                        <div className="w-14 h-14 bg-brand-light rounded-sm flex items-center justify-center text-brand-accent mb-6 group-hover:bg-brand-accent group-hover:text-white transition-colors duration-300">
                            <Box className="w-7 h-7" />
                        </div>
                        <h3 className="text-xl font-serif text-brand-dark mb-3">Reserva de Blocos</h3>
                        <p className="text-brand-text/70 mb-6 text-sm leading-relaxed">
                            Prioridade na escolha e reserva de lotes e blocos exclusivos para obras de alto padrão.
                        </p>
                        <span className="inline-flex items-center text-xs font-bold uppercase tracking-widest text-brand-accent group-hover:gap-2 transition-all">
                            Verificar Disponibilidade <ArrowRight className="w-3 h-3 ml-1" />
                        </span>
                    </motion.div>
                </div>

                <div className="mt-16 text-center">
                    <a href="#contact" className="inline-block px-10 py-4 bg-brand-dark text-white font-bold tracking-widest uppercase text-xs hover:bg-brand-accent transition-colors duration-300">
                        Torne-se um Parceiro Master Rocha
                    </a>
                </div>
            </div>
        </section>
    );
};

export default Architects;
