import React from 'react';
import { Mail, MessageCircle, MapPin, ExternalLink, Clock, Send } from 'lucide-react';
import { motion } from 'framer-motion';

const Contact = () => {
    const contactMethods = [
        {
            icon: MessageCircle,
            title: 'WhatsApp',
            value: '+91 9346863340',
            link: 'https://wa.me/919346863340',
            color: 'bg-emerald-50 text-emerald-600',
            desc: 'Instant chat for quick inquiries and project updates.'
        },
        {
            icon: Mail,
            title: 'Email',
            value: 'contact@autozenin.com',
            link: 'https://mail.google.com/mail/?view=cm&fs=1&to=contact@autozenin.com',
            color: 'bg-blue-50 text-blue-600',
            desc: 'Send us detailed project requirements and get a quote.'
        }
    ];

    const stats = [
        { label: 'Response Time', value: '< 2 Hours', icon: Clock },
        { label: 'Available', value: '24/7 Support', icon: Send }
    ];

    return (
        <div className="pt-20 pb-24">
            {/* Header */}
            <section className="py-24 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                    >
                        <span className="text-blue-600 font-bold tracking-widest uppercase text-sm mb-4 block">Get In Touch</span>
                        <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 mb-8">Let's build something <span className="gradient-text">amazing</span></h1>
                        <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
                            Have a project in mind or looking for consultation? Reach out directly via WhatsApp or Email. We respond quickly!
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Contact Grid */}
            <section className="py-12">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-24">
                        {contactMethods.map((method, index) => (
                            <motion.a 
                                key={index} 
                                href={method.link} 
                                target="_blank" 
                                rel="noopener noreferrer" 
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="flex flex-col items-center p-12 rounded-[2.5rem] bg-white shadow-xl border border-slate-100 hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 group relative overflow-hidden"
                            >
                                <div className={`absolute top-0 right-0 w-32 h-32 ${method.color} opacity-5 rounded-bl-[100px] -mr-10 -mt-10 group-hover:scale-110 transition-transform duration-700`}></div>
                                
                                <div className={`w-24 h-24 rounded-3xl flex items-center justify-center mb-8 shadow-lg group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 ${method.color}`}>
                                    <method.icon size={48} />
                                </div>
                                <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-3">{method.title}</h3>
                                <p className="text-2xl font-bold text-slate-900 mb-4 group-hover:text-blue-600 transition-colors uppercase tracking-tight">{method.value}</p>
                                <p className="text-slate-500 text-center mb-8 max-w-xs">{method.desc}</p>
                                
                                <div className="text-blue-600 font-bold flex items-center space-x-2 bg-blue-50 px-8 py-4 rounded-full transition-all group-hover:bg-blue-600 group-hover:text-white shadow-sm">
                                    <span>Connect Now</span>
                                    <ExternalLink size={20} />
                                </div>
                            </motion.a>
                        ))}
                    </div>

                    {/* Footer Info */}
                    <div className="flex flex-col md:flex-row items-center justify-center gap-12 py-12 border-t border-slate-100 italic font-medium">
                        <div className="flex items-center space-x-4">
                            <div className="w-12 h-12 rounded-2xl bg-slate-50 flex items-center justify-center text-blue-600">
                                <MapPin size={24} />
                            </div>
                            <div>
                                <p className="text-slate-400 text-sm font-bold uppercase tracking-widest">Location</p>
                                <p className="text-slate-800 font-bold">Vijayawada, India</p>
                            </div>
                        </div>
                        {stats.map((stat, i) => (
                             <div key={i} className="flex items-center space-x-4">
                                <div className="w-12 h-12 rounded-2xl bg-slate-50 flex items-center justify-center text-blue-600">
                                    <stat.icon size={24} />
                                </div>
                                <div>
                                    <p className="text-slate-400 text-sm font-bold uppercase tracking-widest">{stat.label}</p>
                                    <p className="text-slate-800 font-bold">{stat.value}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Contact;
