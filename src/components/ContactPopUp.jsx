import React, { useState } from 'react';
import { MessageCircle, X, Send, Mail, Phone } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const ContactPopUp = () => {
    const [isOpen, setIsOpen] = useState(false);

    const contactMethods = [
        {
            icon: MessageCircle,
            label: 'WhatsApp',
            value: '+91 9346863340',
            link: 'https://wa.me/919346863340',
            color: 'bg-emerald-500'
        },
        {
            icon: Mail,
            label: 'Email',
            value: 'contact@autozenin.com',
            link: 'https://mail.google.com/mail/?view=cm&fs=1&to=contact@autozenin.com',
            color: 'bg-blue-600'
        }
    ];

    return (
        <div className="fixed bottom-8 right-8 z-[100]">
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8, y: 20, transformOrigin: 'bottom right' }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.8, y: 20 }}
                        className="absolute bottom-20 right-0 w-80 bg-white rounded-3xl shadow-2xl border border-slate-100 overflow-hidden"
                    >
                        {/* Header */}
                        <div className="bg-slate-900 p-6 text-white">
                            <h3 className="text-xl font-bold mb-1">Quick Contact</h3>
                            <p className="text-slate-400 text-sm">We usually respond in under 2 hours.</p>
                        </div>

                        {/* Content */}
                        <div className="p-4 space-y-3">
                            {contactMethods.map((method, index) => (
                                <a
                                    key={index}
                                    href={method.link}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center p-4 rounded-2xl bg-slate-50 hover:bg-slate-100 transition-colors group"
                                >
                                    <div className={`w-10 h-10 ${method.color} text-white rounded-xl flex items-center justify-center mr-4 group-hover:scale-110 transition-transform`}>
                                        <method.icon size={20} />
                                    </div>
                                    <div className="flex-grow">
                                        <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">{method.label}</p>
                                        <p className="text-sm font-bold text-slate-800">{method.value}</p>
                                    </div>
                                </a>
                            ))}
                        </div>

                        {/* Footer */}
                        <div className="p-4 bg-slate-50 border-t border-slate-100 text-center">
                            <p className="text-xs text-slate-500 font-medium">Autozenin Technologies Ltd.</p>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Toggle Button */}
            <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsOpen(!isOpen)}
                className={`w-16 h-16 rounded-full flex items-center justify-center shadow-2xl transition-all duration-300 ${isOpen ? 'bg-slate-900 text-white rotate-90' : 'bg-blue-600 text-white'}`}
            >
                {isOpen ? <X size={28} /> : <MessageCircle size={28} />}
                
                {!isOpen && (
                    <span className="absolute -top-1 -right-1 flex h-4 w-4">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-4 w-4 bg-blue-500"></span>
                    </span>
                )}
            </motion.button>
        </div>
    );
};

export default ContactPopUp;
