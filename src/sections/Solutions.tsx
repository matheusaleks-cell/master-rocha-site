import { motion } from 'framer-motion';
import { Layers, Utensils, Frame, TrendingUp, Ruler, ClipboardCheck } from 'lucide-react';

const solutions = [
    {
        icon: <Layers className="w-8 h-8" />,
        title: "Revestimentos",
        description: "Pedras naturais e sintéticas de alta performance para ambientes internos e externos."
    },
    {
        icon: <Utensils className="w-8 h-8" />,
        title: "Bancadas Gourmet",
        description: "Soluções sob medida para cozinhas, banheiros e áreas de lazer com acabamento premium."
    },
    {
        icon: <Frame className="w-8 h-8" />,
        title: "Paredes & Painéis",
        description: "Superfícies verticais que se tornam obras de arte com texturas exclusivas."
    },
    {
        icon: <TrendingUp className="w-8 h-8" />,
        title: "Escadas Especiais",
        description: "Projetos de escadarias com cortes precisos e design estrutural refinado."
    },
    {
        icon: <Ruler className="w-8 h-8" />,
        title: "Projetos Sob Medida",
        description: "Corte e execução personalizada garantindo o encaixe perfeito em cada detalhe."
    },
    {
        icon: <ClipboardCheck className="w-8 h-8" />,
        title: "Assessoria Técnica",
        description: "Acompanhamento profissional desde a especificação até a instalação final."
    }
];

const Solutions = () => {
    return (
        <section id="solutions" className="py-24 bg-white">
            <div className="container mx-auto px-4 md:px-6">

                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h4 className="text-brand-accent uppercase tracking-widest text-sm font-bold mb-3">Nossas Especialidades</h4>
                    <h2 className="text-3xl md:text-5xl font-serif text-brand-dark font-bold mb-6">Soluções Completas</h2>
                    <p className="text-brand-text/70 text-lg font-light">
                        Da escolha do material ao acabamento final, cada etapa é executada com precisão, técnica e cuidado absoluto.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {solutions.map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            viewport={{ once: true }}
                            className="group p-8 border border-brand-soft hover:border-brand-accent/50 bg-brand-light/20 hover:bg-white hover:shadow-xl transition-all duration-300 rounded-sm"
                        >
                            <div className="mb-6 text-brand-accent group-hover:scale-110 transition-transform duration-300">
                                {item.icon}
                            </div>
                            <h3 className="text-xl font-serif font-bold text-brand-dark mb-4 group-hover:text-brand-accent transition-colors">
                                {item.title}
                            </h3>
                            <p className="text-brand-text/70 font-light leading-relaxed">
                                {item.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Solutions;
