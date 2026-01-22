import { ArrowUp, Instagram, Facebook, Linkedin } from 'lucide-react';
import logoWhite from '../assets/logo-white.png';

const Footer = () => {
    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    };

    return (
        <footer className="bg-[#121212] text-white pt-20 pb-10 border-t border-white/5">
            <div className="container mx-auto px-4 md:px-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">

                    {/* Brand Column */}
                    <div className="md:col-span-1 space-y-6">
                        <div>
                            <img src={logoWhite} alt="Master Rocha" className="h-12 w-auto mb-4 opacity-90" />
                            <div className="text-[10px] uppercase tracking-[0.3em] text-brand-accent font-medium pl-1">Uma empresa Grupo DJK</div>
                        </div>
                        <p className="text-gray-400 text-sm leading-relaxed opacity-80">
                            Transformando a brutalidade da pedra em sofisticação para ambientes exclusivos.
                        </p>
                    </div>

                    {/* Links Column */}
                    <div className="md:col-span-1">
                        <h4 className="text-sm font-bold uppercase tracking-widest text-white/50 mb-6">Navegação</h4>
                        <ul className="space-y-3 text-sm text-gray-400">
                            <li><a href="#home" className="hover:text-brand-accent transition-colors">Início</a></li>
                            <li><a href="#about" className="hover:text-brand-accent transition-colors">Sobre Nós</a></li>
                            <li><a href="#solutions" className="hover:text-brand-accent transition-colors">Soluções</a></li>
                            <li><a href="#portfolio" className="hover:text-brand-accent transition-colors">Portfólio</a></li>
                        </ul>
                    </div>

                    {/* Contact Column */}
                    <div className="md:col-span-2">
                        <h4 className="text-sm font-bold uppercase tracking-widest text-white/50 mb-6">Entre em Contato</h4>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm text-gray-400">
                            <div>
                                <p className="text-brand-accent mb-1">Central de Vendas</p>
                                <p>(11) 94074-5814</p>
                                <p>contato@masterrocha.com.br</p>
                            </div>
                            <div>
                                <p className="text-brand-accent mb-1">Localização</p>
                                <p>Sede em Franco da Rocha - SP.<br />Atendemos em todo o território nacional.</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500 gap-4">
                    <p>&copy; {new Date().getFullYear()} Master Rocha • Grupo DJK. Todos os direitos reservados.</p>
                    <div className="flex items-center gap-6">
                        <div className="flex items-center gap-4 mr-4 border-r border-white/10 pr-6">
                            <a href="#" className="hover:text-brand-accent transition-colors"><Instagram className="w-4 h-4" /></a>
                            <a href="#" className="hover:text-brand-accent transition-colors"><Facebook className="w-4 h-4" /></a>
                            <a href="#" className="hover:text-brand-accent transition-colors"><Linkedin className="w-4 h-4" /></a>
                        </div>
                        <button
                            onClick={scrollToTop}
                            className="flex items-center gap-2 hover:text-brand-accent transition-colors group"
                        >
                            <span className="uppercase tracking-widest">Topo</span>
                            <ArrowUp className="w-4 h-4 group-hover:-translate-y-1 transition-transform" />
                        </button>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
