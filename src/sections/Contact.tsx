import { motion } from 'framer-motion';
import { Phone, Mail, Instagram, MapPin } from 'lucide-react';

const Contact = () => {
    return (
        <section id="contact" className="relative py-24 bg-white overflow-hidden">
            <div className="container mx-auto px-4 md:px-6">
                <div className="flex flex-col lg:flex-row gap-16">

                    {/* Contact Info */}
                    <div className="lg:w-1/3 space-y-10">
                        <div>
                            <h4 className="text-brand-accent uppercase tracking-widest text-sm font-bold mb-3">Contato</h4>
                            <h2 className="text-4xl font-serif text-brand-dark font-bold mb-6">Dê início ao seu projeto</h2>
                            <p className="text-brand-text/70 leading-relaxed mb-8">
                                Transforme seu ambiente com soluções em pedra que unem design, técnica e sofisticação.
                            </p>
                        </div>

                        <div className="space-y-6">
                            <div className="flex items-start gap-4">
                                <div className="p-3 bg-brand-light rounded-sm text-brand-accent">
                                    <Phone className="w-5 h-5" />
                                </div>
                                <div>
                                    <h5 className="font-bold text-brand-dark mb-1">Telefone / WhatsApp</h5>
                                    <a
                                        href="https://wa.me/5511940745814"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-brand-text/80 hover:text-brand-accent transition-colors cursor-pointer inline-block"
                                    >
                                        (11) 94074-5814
                                    </a>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="p-3 bg-brand-light rounded-sm text-brand-accent">
                                    <Mail className="w-5 h-5" />
                                </div>
                                <div>
                                    <h5 className="font-bold text-brand-dark mb-1">E-mail</h5>
                                    <p className="text-brand-text/80 hover:text-brand-accent transition-colors cursor-pointer">contato@masterrocha.com.br</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="p-3 bg-brand-light rounded-sm text-brand-accent">
                                    <Instagram className="w-5 h-5" />
                                </div>
                                <div>
                                    <h5 className="font-bold text-brand-dark mb-1">Instagram</h5>
                                    <p className="text-brand-text/80 hover:text-brand-accent transition-colors cursor-pointer">@masterrocha</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="p-3 bg-brand-light rounded-sm text-brand-accent">
                                    <MapPin className="w-5 h-5" />
                                </div>
                                <div>
                                    <h5 className="font-bold text-brand-dark mb-1">Área de Atendimento</h5>
                                    <p className="text-brand-text/80">Sede em Franco da Rocha - SP. Atendemos em todo o território nacional.</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Form */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true }}
                        className="lg:w-2/3 bg-brand-light p-8 md:p-12 rounded-sm shadow-sm border-t-4 border-brand-accent"
                    >
                        <form className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-brand-dark uppercase tracking-wide">Nome Completo</label>
                                    <input type="text" className="w-full px-4 py-3 bg-white border border-brand-soft focus:border-brand-accent focus:outline-none transition-colors" placeholder="Seu nome" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-brand-dark uppercase tracking-wide">Telefone</label>
                                    <input type="tel" className="w-full px-4 py-3 bg-white border border-brand-soft focus:border-brand-accent focus:outline-none transition-colors" placeholder="(11) 99999-9999" />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-medium text-brand-dark uppercase tracking-wide">E-mail</label>
                                <input type="email" className="w-full px-4 py-3 bg-white border border-brand-soft focus:border-brand-accent focus:outline-none transition-colors" placeholder="seu@email.com" />
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-medium text-brand-dark uppercase tracking-wide">Mensagem</label>
                                <textarea rows={4} className="w-full px-4 py-3 bg-white border border-brand-soft focus:border-brand-accent focus:outline-none transition-colors resize-none" placeholder="Conte sobre seu projeto..."></textarea>
                            </div>

                            <button type="submit" className="w-full py-4 bg-brand-dark text-white font-bold tracking-widest uppercase hover:bg-brand-accent transition-colors duration-300">
                                Solicitar Orçamento
                            </button>
                        </form>
                    </motion.div>

                </div>
            </div>
        </section>
    );
};

export default Contact;
