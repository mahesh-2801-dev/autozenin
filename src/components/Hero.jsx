import React from 'react';
import { ArrowRight, Sparkles, Zap, Shield, Globe } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const Hero = () => {
    return (
        <section className="relative pt-32 pb-20 lg:pt-52 lg:pb-32 overflow-hidden bg-white">
            {/* Background elements */}
            <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-blue-50 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
            <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-violet-50 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
            
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="text-center max-w-5xl mx-auto">
                    <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-full bg-slate-900 text-white text-sm font-bold mb-10 shadow-xl shadow-slate-900/10"
                    >
                        <Sparkles size={16} className="text-blue-400" />
                        <span className="uppercase tracking-widest text-[10px]">Digital Excellence for Businesses</span>
                    </motion.div>

                    <motion.h1 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-5xl md:text-7xl lg:text-8xl font-black text-slate-900 leading-[0.9] tracking-tighter mb-8"
                    >
                        Scale your business <br />
                        <span className="gradient-text">without the stress.</span>
                    </motion.h1>

                    <motion.p 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="text-xl md:text-2xl text-slate-500 mb-12 leading-relaxed max-w-3xl mx-auto font-medium"
                    >
                        We build high-performance websites and strategic marketing systems that bring you customers while you focus on what you do best.
                    </motion.p>

                    <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        className="flex flex-col sm:flex-row items-center justify-center gap-6"
                    >
                        <Link to="/contact" className="btn-primary flex items-center space-x-3 text-lg px-10 py-5">
                            <span>Start Your Project</span>
                            <ArrowRight size={22} />
                        </Link>
                        <Link to="/services" className="btn-outline flex items-center space-x-3 text-lg px-10 py-5">
                            <span>Our Services</span>
                        </Link>
                    </motion.div>

                    {/* Trust badges */}
                    <motion.div 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.5 }}
                        className="mt-24 pt-12 border-t border-slate-100 grid grid-cols-2 md:grid-cols-4 gap-8 grayscale opacity-50"
                    >
                        <div className="flex items-center justify-center space-x-2 font-bold text-slate-400">
                            <Zap size={20} />
                            <span>Fast Delivery</span>
                        </div>
                        <div className="flex items-center justify-center space-x-2 font-bold text-slate-400">
                            <Shield size={20} />
                            <span>Secure Code</span>
                        </div>
                        <div className="flex items-center justify-center space-x-2 font-bold text-slate-400">
                            <Globe size={20} />
                            <span>Global Standards</span>
                        </div>
                        <div className="flex items-center justify-center space-x-2 font-bold text-slate-400 text-sm">
                            <span className="text-xl">🏆</span>
                            <span>Top Rated</span>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
