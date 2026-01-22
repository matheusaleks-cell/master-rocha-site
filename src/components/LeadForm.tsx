import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Check } from 'lucide-react';

const LeadForm = () => {
    const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setStatus('submitting');
        // Simulate API call
        setTimeout(() => {
            setStatus('success');
            // Here you would redirect to WhatsApp or download the catalog
            // window.open('https://wa.me/5511940745814?text=Ol%C3%A1%2C+acabei+de+me+cadastrar+na+LP+e+quero+minha+consultoria.', '_blank');
        }, 1500);
    };

    if (status === 'success') {
        return (
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-white p-8 rounded-xl shadow-2xl text-center"
            >
                <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Check className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-serif text-brand-dark mb-2">Solicitação Recebida!</h3>
                <p className="text-gray-600 mb-6">
                    Em instantes um de nossos especialistas entrará em contato via WhatsApp.
                </p>
                <button
                    onClick={() => window.location.reload()}
                    className="text-brand-accent font-bold text-sm uppercase tracking-widest hover:underline"
                >
                    Voltar
                </button>
            </motion.div>
        );
    }

    return (
        <div className="bg-white p-8 md:p-10 rounded-xl shadow-2xl border border-gray-100 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-brand-accent to-brand-dark"></div>

            <div className="mb-8">
                <h3 className="text-2xl md:text-3xl font-serif text-brand-dark mb-2">Consultoria Gratuita</h3>
                <p className="text-gray-500 text-sm">
                    Preencha para receber nosso contato e um catálogo exclusivo.
                </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                    <label htmlFor="name" className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">Nome Completo</label>
                    <input
                        type="text"
                        id="name"
                        required
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 focus:border-brand-accent focus:ring-0 outline-none transition-colors"
                        placeholder="Seu nome"
                    />
                </div>

                <div>
                    <label htmlFor="whatsapp" className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">WhatsApp</label>
                    <input
                        type="tel"
                        id="whatsapp"
                        required
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 focus:border-brand-accent focus:ring-0 outline-none transition-colors"
                        placeholder="(11) 99999-9999"
                    />
                </div>

                <div>
                    <label htmlFor="type" className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">Tipo de Projeto</label>
                    <select
                        id="type"
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 focus:border-brand-accent focus:ring-0 outline-none transition-colors text-gray-700"
                    >
                        <option value="residencial">Residencial</option>
                        <option value="comercial">Comercial</option>
                        <option value="corporativo">Corporativo</option>
                        <option value="parceria">Parceria (Arquiteto/Designer)</option>
                    </select>
                </div>

                <button
                    type="submit"
                    disabled={status === 'submitting'}
                    className="w-full py-4 bg-brand-accent text-white font-bold uppercase tracking-widest text-sm hover:bg-brand-dark transition-colors duration-300 flex items-center justify-center gap-2"
                >
                    {status === 'submitting' ? 'Enviando...' : 'Quero Minha Consultoria'}
                    {!status && <ArrowRight className="w-4 h-4" />}
                </button>

                <p className="text-xs text-center text-gray-400 mt-4">
                    Seus dados estão seguros. Não enviamos spam.
                </p>
            </form>
        </div>
    );
};

export default LeadForm;
