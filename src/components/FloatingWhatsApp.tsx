import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, X } from 'lucide-react';

const FloatingWhatsApp = () => {
    const [isOpen, setIsOpen] = useState(false);

    const phoneNumber = "5511940745814";
    const defaultMessage = "Olá, gostaria de saber mais sobre a Master Rocha.";

    // Quick options
    const options = [
        { label: "Falar com Vendas", message: "Olá, gostaria de um orçamento para meu projeto." },
        { label: "Suporte Técnico", message: "Preciso de ajuda com especificações técnicas." },
        { label: "Sou Arquiteto", message: "Gostaria de conhecer a Área do Arquiteto." },
    ];

    const handleWhatsAppClick = (message = defaultMessage) => {
        const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
        window.open(url, '_blank');
    };

    return (
        <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-4">
            {/* Menu Options */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 20, scale: 0.9 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 20, scale: 0.9 }}
                        className="bg-white rounded-lg shadow-xl p-4 mb-2 min-w-[200px] border border-gray-100"
                    >
                        <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-3 px-2">Como podemos ajudar?</p>
                        <div className="flex flex-col gap-2">
                            {options.map((opt, idx) => (
                                <button
                                    key={idx}
                                    onClick={() => handleWhatsAppClick(opt.message)}
                                    className="text-left px-3 py-2 text-sm text-gray-700 hover:bg-brand-light hover:text-brand-accent rounded-md transition-colors font-medium"
                                >
                                    {opt.label}
                                </button>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Main Button */}
            <motion.button
                onClick={() => setIsOpen(!isOpen)}
                onHoverStart={() => !isOpen && setIsOpen(true)}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className={`w-14 h-14 rounded-full shadow-lg flex items-center justify-center transition-colors duration-300 ${isOpen ? 'bg-gray-800 text-white' : 'bg-[#25D366] text-white'
                    }`}
            >
                <AnimatePresence mode="wait">
                    {isOpen ? (
                        <motion.div
                            key="close"
                            initial={{ rotate: -90, opacity: 0 }}
                            animate={{ rotate: 0, opacity: 1 }}
                            exit={{ rotate: 90, opacity: 0 }}
                        >
                            <X className="w-6 h-6" />
                        </motion.div>
                    ) : (
                        <motion.div
                            key="chat"
                            initial={{ scale: 0.5, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.5, opacity: 0 }}
                        >
                            <MessageCircle className="w-7 h-7" />
                        </motion.div>
                    )}
                </AnimatePresence>
            </motion.button>

            {/* Pulse Effect (only when closed) */}
            {!isOpen && (
                <span className="absolute bottom-0 right-0 w-14 h-14 bg-[#25D366] rounded-full animate-ping opacity-20 -z-10 pointer-events-none"></span>
            )}
        </div>
    );
};

export default FloatingWhatsApp;
