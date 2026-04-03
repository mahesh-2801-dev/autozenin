import React from 'react';
import { Users, Code, Rocket, Award, Target, Zap } from 'lucide-react';
import { motion } from 'framer-motion';

const About = () => {
    const values = [
        { icon: Award, title: 'Quality First', desc: 'We don\'t compromise on the quality of our code or design.' },
        { icon: Target, title: 'Results Driven', desc: 'Our focus is always on ROI and business growth for our clients.' },
        { icon: Zap, title: 'Fast Delivery', desc: 'We build efficiently without sacrificing attention to detail.' }
    ];

    return (
        <div className="pt-20 pb-24 font-outfit">
            {/* Professional Header */}
            <section className="py-20 bg-slate-50 border-b border-slate-100 mb-12">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <h1 className="text-4xl md:text-6xl font-black text-slate-900 mb-6 tracking-tighter">
                            About <span className="gradient-text">Autozenin</span>
                        </h1>
                        <p className="text-xl text-slate-500 max-w-2xl mx-auto leading-relaxed">
                            A small team from Vijayawada building professional technology for businesses worldwide.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Content Section */}
            <section className="py-12 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center mb-32">
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                            className="text-left"
                        >
                            <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-blue-50 text-blue-700 text-xs font-bold mb-8 border border-blue-100 uppercase tracking-widest">
                                <Users size={14} />
                                <span>Our Identity</span>
                            </div>
                            <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-8 tracking-tight">Who We Are</h2>
                            <p className="text-xl text-slate-600 leading-relaxed mb-8 font-medium">
                                We believe that high-end technology and a strong online presence shouldn't be complicated or overpriced.
                            </p>
                            <p className="text-lg text-slate-500 leading-relaxed mb-12">
                                We are dedicated to providing clear, effective solutions without the jargon to help local and global businesses scale effortlessly. From our base in Vijayawada, we serve a global clientele with precision.
                            </p>

                            <div className="space-y-10">
                                <div className="flex items-start group">
                                    <div className="mt-1 bg-blue-600 text-white p-4 rounded-2xl mr-6 shadow-xl shadow-blue-500/20 group-hover:rotate-6 transition-transform">
                                        <Code size={24} />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-slate-900 text-xl mb-2">Websites that Convert</h4>
                                        <p className="text-slate-500 leading-relaxed">We design and develop fast, modern, and SEO-optimized websites that turn visitors into loyal customers.</p>
                                    </div>
                                </div>
                                <div className="flex items-start group">
                                    <div className="mt-1 bg-violet-600 text-white p-4 rounded-2xl mr-6 shadow-xl shadow-violet-500/20 group-hover:rotate-6 transition-transform">
                                        <Rocket size={24} />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-slate-900 text-xl mb-2">Digital Marketing Services</h4>
                                        <p className="text-slate-500 leading-relaxed">Strategic campaigns and growth hacking to reach your target audience and scale your revenue efficiently.</p>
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
                            <div className="absolute inset-0 bg-blue-600/5 rounded-[4rem] blur-3xl transform translate-y-12"></div>
                            <img 
                                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=800" 
                                alt="Our Team" 
                                className="rounded-[3rem] shadow-[0_32px_64px_-16px_rgba(0,0,0,0.1)] relative z-10 w-full object-cover h-[550px]"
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
