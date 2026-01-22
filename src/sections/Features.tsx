import { motion } from 'framer-motion';
import { Star, ShieldCheck, Truck, Users, Gem } from 'lucide-react';

const features = [
    {
        icon: <Users className="w-6 h-6" />,
        text: "Atendimento personalizado"
    },
    {
        icon: <Star className="w-6 h-6" />,
        text: "Precisão e acabamento impecável"
    },
    {
        icon: <Truck className="w-6 h-6" />,
        text: "Entrega e instalação sob medida"
    },
    {
        icon: <ShieldCheck className="w-6 h-6" />,
        text: "Parceria com arquitetos e construtoras"
    },
    {
        icon: <Gem className="w-6 h-6" />,
        text: "Materiais exclusivos e selecionados"
    }
];

const Features = () => {
    return (
        <section className="py-20 bg-brand-dark text-white relative overflow-hidden">
            {/* Texture Overlay (Optional, using CSS pattern could be nice) */}
            <div className="absolute inset-0 opacity-5 bg-[url('https://www.transparenttextures.com/patterns/dark-matter.png')]"></div>

            <div className="container mx-auto px-4 md:px-6 relative z-10">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">Compromisso com a Excelência</h2>
                    <div className="w-20 h-1 bg-brand-accent mx-auto"></div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 relative z-10">
                    {features.map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            viewport={{ once: true }}
                            className="group relative p-8 border border-white/5 hover:border-brand-accent/30 bg-[#1a1a1a] hover:bg-[#202020] transition-all duration-300 rounded-sm"
                        >
                            <div className="w-12 h-12 flex items-center justify-center mb-6 text-brand-accent group-hover:scale-110 transition-transform duration-300">
                                {item.icon}
                            </div>
                            <h3 className="text-lg font-serif text-white mb-2 group-hover:text-brand-accent transition-colors">
                                {item.text}
                            </h3>
                            <div className="w-8 h-[1px] bg-white/10 group-hover:w-full group-hover:bg-brand-accent/50 transition-all duration-500 mt-4" />
                        </motion.div>
                    ))}

                    {/* Production Capabilities - Integrated seamlessly as the 6th item */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.5 }}
                        viewport={{ once: true }}
                        className="group relative p-8 border border-brand-accent/20 bg-brand-accent/10 hover:bg-brand-accent/15 transition-all duration-300 rounded-sm flex flex-col justify-center"
                    >
                        <div className="absolute top-4 right-4 text-brand-accent/20 group-hover:text-brand-accent/40 transition-colors">
                            <Gem className="w-16 h-16" />
                        </div>
                        <h3 className="text-xl font-serif text-brand-accent mb-3 relative z-10">Produção Própria</h3>
                        <p className="text-gray-300 text-sm leading-relaxed relative z-10">
                            <strong>Pedreira própria</strong> e tecnologia <strong>CNC</strong>. Controle total da qualidade, da extração à instalação.
                        </p>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Features;
