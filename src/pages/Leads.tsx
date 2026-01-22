import { Check, Star, Shield, PenTool } from 'lucide-react';
import LeadForm from '../components/LeadForm';
import logoDark from '../assets/logo-dark.png';
// Using hero image for background
import heroImage from '../assets/hero.png';

const Leads = () => {
    return (
        <div className="min-h-screen bg-white font-sans text-brand-text">
            {/* Header Simplified */}
            <header className="absolute top-0 left-0 w-full py-6 z-20">
                <div className="container mx-auto px-4 md:px-6">
                    <img src={logoDark} alt="Master Rocha" className="h-10 w-auto" />
                </div>
            </header>

            <div className="relative min-h-screen flex items-center pt-24 pb-12 md:pt-0 md:pb-0">
                {/* Background Image (Lower opacity or masked) */}
                <div className="absolute inset-0 z-0">
                    <img src={heroImage} alt="Background" className="w-full h-full object-cover opacity-10" />
                    <div className="absolute inset-0 bg-gradient-to-r from-white via-white/80 to-transparent"></div>
                </div>

                <div className="container mx-auto px-4 md:px-6 relative z-10">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">

                        {/* Left Column: Copy */}
                        <div className="max-w-2xl">
                            <div className="inline-flex items-center gap-2 px-3 py-1 bg-brand-light border border-brand-soft rounded-full text-[10px] font-bold uppercase tracking-widest text-brand-accent mb-6">
                                <Star className="w-3 h-3 fill-current" />
                                Especialistas em Alto Padrão
                            </div>

                            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif text-brand-dark leading-tight mb-6">
                                Transforme seu Projeto com a <span className="text-brand-accent italic">Exclusividade</span> das Pedras Naturais.
                            </h1>

                            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                                Do clássico ao contemporâneo, a Master Rocha entrega sofisticação, técnica apurada e durabilidade para obras que exigem o extraordinário.
                            </p>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-10">
                                <div className="flex gap-4">
                                    <div className="w-10 h-10 bg-brand-light rounded-sm flex items-center justify-center text-brand-accent shrink-0">
                                        <Shield className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-brand-dark mb-1">Garantia e Procedência</h4>
                                        <p className="text-xs text-gray-500">Materiais selecionados com rigoroso controle de qualidade.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4">
                                    <div className="w-10 h-10 bg-brand-light rounded-sm flex items-center justify-center text-brand-accent shrink-0">
                                        <PenTool className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-brand-dark mb-1">Execução Impecável</h4>
                                        <p className="text-xs text-gray-500">Equipe técnica especializada em cortes e acabamentos finos.</p>
                                    </div>
                                </div>
                            </div>

                            <div className="flex items-center gap-2 text-xs font-bold text-gray-400 uppercase tracking-widest">
                                <Check className="w-4 h-4 text-green-500" />
                                Atendemos todo o Brasil
                            </div>
                        </div>

                        {/* Right Column: Form */}
                        <div className="lg:pl-10">
                            <LeadForm />
                        </div>

                    </div>
                </div>
            </div>

            {/* Simple Footer */}
            <footer className="bg-gray-50 py-8 border-t border-gray-100 text-center text-xs text-gray-400">
                <div className="container mx-auto px-4">
                    <p>&copy; {new Date().getFullYear()} Master Rocha. Todos os direitos reservados.</p>
                    <p className="mt-2">Sede em Franco da Rocha - SP.</p>
                </div>
            </footer>
        </div>
    );
};

export default Leads;
