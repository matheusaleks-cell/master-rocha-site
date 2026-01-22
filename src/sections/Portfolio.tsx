import { motion } from 'framer-motion';
import travertinoImg from '../assets/travertino.png';
import blackImg from '../assets/black-stone.png';
import moledoImg from '../assets/moledo.png';

const materials = [
    {
        id: 1,
        name: "Travertino Rock Face",
        description: "Beleza clássica com textura rústica e alta durabilidade.",
        fullDescription: "O Travertino Rock Face oferece um visual imponente com suas qualidades antiderrapantes e atérmicas, ideal para áreas externas e fachadas.",
        image: travertinoImg
    },
    {
        id: 2,
        name: "Rock Face Evo Black",
        description: "Sofisticação moderna em tons escuros e profundos.",
        fullDescription: "Com acabamento texturizado e tonalidade grafite intensa nobre, é perfeito para contrastes elegantes em projetos contemporâneos.",
        image: blackImg
    },
    {
        id: 3,
        name: "Pedra Moledo",
        description: "Rusticidade orgânica para ambientes acolhedores.",
        fullDescription: "A Pedra Moledo traz a natureza bruta para o design, criando superfícies únicas com seus tons terrosos e formatos irregulares.",
        image: moledoImg
    }
];

const Portfolio = () => {
    return (
        <section id="materials" className="py-24 bg-brand-light">
            <div className="container mx-auto px-4 md:px-6">
                <div className="text-center mb-16">
                    <h4 className="text-brand-accent uppercase tracking-widest text-sm font-bold mb-3">Nosso Acervo</h4>
                    <h2 className="text-3xl md:text-5xl font-serif text-brand-dark font-bold mb-6">Portfólio de Materiais</h2>
                    <p className="text-brand-text/70 text-lg font-light max-w-2xl mx-auto">
                        Pedras e superfícies selecionadas pela beleza, resistência e performance ao longo do tempo.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {materials.map((material) => (
                        <motion.div
                            key={material.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6 }}
                            viewport={{ once: true }}
                            className="group relative h-[500px] overflow-hidden rounded-sm cursor-pointer shadow-lg"
                        >
                            {/* Background Image with Zoom Effect */}
                            <div className="absolute inset-0 w-full h-full">
                                <img
                                    src={material.image}
                                    alt={material.name}
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-300" />
                            </div>

                            {/* Content */}
                            <div className="absolute bottom-0 left-0 w-full p-8 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                                <h3 className="text-2xl font-serif font-bold text-white mb-2">{material.name}</h3>
                                <p className="text-gray-300 font-light mb-4 opacity-100 transition-opacity duration-300">
                                    {material.description}
                                </p>
                                <div className="h-0 overflow-hidden group-hover:h-auto group-hover:overflow-visible transition-all duration-500 delay-100">
                                    <p className="text-gray-400 text-sm leading-relaxed mb-4 border-l-2 border-brand-accent pl-4">
                                        {material.fullDescription}
                                    </p>
                                    <button className="text-brand-accent text-sm tracking-widest uppercase hover:text-white transition-colors">
                                        Solicitar Amostra &rarr;
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Portfolio;
