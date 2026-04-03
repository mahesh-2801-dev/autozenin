import React from 'react';
import { Users, Code, Cpu, Award, Target, Zap } from 'lucide-react';
import { motion } from 'framer-motion';

const About = () => {
    const values = [
        { icon: Award, title: 'Quality First', desc: 'We don\'t compromise on the quality of our code or design.' },
        { icon: Target, title: 'Results Driven', desc: 'Our focus is always on ROI and business growth for our clients.' },
        { icon: Zap, title: 'Fast Delivery', desc: 'We build efficiently without sacrificing attention to detail.' }
    ];

    return (
        <div className="pt-20 pb-24">
            {/* Hero Section */}
            <section className="relative py-24 overflow-hidden bg-slate-900 text-white">
                <div className="absolute top-0 right-0 -translate-y-12 translate-x-12 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl animate-blob"></div>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <h1 className="text-5xl md:text-7xl font-extrabold mb-6 tracking-tight">
                            Building the <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-violet-400">Future</span> of Small Business
                        </h1>
                        <p className="text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
                            A small team from Vijayawada building real technology for real businesses. No jargon, just results.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Content Section */}
            <section className="py-24 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                        >
                            <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-blue-50 text-blue-700 text-sm font-semibold mb-6 border border-blue-100">
                                <Users size={16} />
                                <span>Our Identity</span>
                            </div>
                            <h2 className="text-4xl font-bold text-slate-900 mb-6">Who We Are</h2>
                            <p className="text-xl text-slate-600 leading-relaxed mb-6 font-medium">
                                We believe that automation and a strong online presence shouldn't be complicated or overly expensive.
                            </p>
                            <p className="text-lg text-slate-600 leading-relaxed mb-10">
                                We are dedicated to providing clear, effective solutions without the jargon to help local and global businesses scale effortlessly. From our base in Vijayawada, we're serving clients worldwide.
                            </p>

                            <div className="space-y-8">
                                <div className="flex items-start">
                                    <div className="mt-1 bg-blue-100 text-blue-600 p-3 rounded-xl mr-5 shadow-sm">
                                        <Code size={24} />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-slate-900 text-lg mb-2">Websites that Convert</h4>
                                        <p className="text-slate-600 leading-relaxed">We design and develop fast, modern, and SEO-optimized websites that actually generate leads for your business.</p>
                                    </div>
                                </div>
                                <div className="flex items-start">
                                    <div className="mt-1 bg-indigo-100 text-indigo-600 p-3 rounded-xl mr-5 shadow-sm">
                                        <Cpu size={24} />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-slate-900 text-lg mb-2">Smart Automations</h4>
                                        <p className="text-slate-600 leading-relaxed">From automated WhatsApp follow-ups to CRM integrations, we build systems to handle your routine inquiries.</p>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                            className="relative"
                        >
                            <div className="absolute inset-0 bg-blue-600 rounded-[3rem] transform translate-x-4 translate-y-4 opacity-10"></div>
                            <img 
                                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=800" 
                                alt="Our Team" 
                                className="rounded-[3rem] shadow-2xl relative z-10 w-full object-cover h-[600px]"
                            />
                        </motion.div>
                    </div>

                    {/* Values Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {values.map((v, i) => (
                            <motion.div 
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                                className="p-10 rounded-3xl bg-slate-50 border border-slate-100 hover:bg-white hover:shadow-xl transition-all duration-300"
                            >
                                <div className="w-14 h-14 bg-blue-600 text-white rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-blue-500/20">
                                    <v.icon size={28} />
                                </div>
                                <h3 className="text-xl font-bold mb-4">{v.title}</h3>
                                <p className="text-slate-600 leading-relaxed">{v.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default About;
