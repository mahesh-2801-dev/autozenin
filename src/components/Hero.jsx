import React from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';

const Hero = () => {
    return (
        <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
            {/* Background blobs */}
            <div className="absolute top-0 -left-4 w-72 h-72 bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob"></div>
            <div className="absolute top-0 -right-4 w-72 h-72 bg-indigo-100 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-2000"></div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
                <div className="text-center max-w-4xl mx-auto">
                    <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-blue-50 text-blue-700 text-sm font-semibold mb-8 border border-blue-100 animate-fade-in">
                        <Sparkles size={16} />
                        <span>Digital Solutions for the Future</span>
                    </div>

                    <h1 className="text-5xl lg:text-7xl font-extrabold text-slate-900 leading-tight tracking-tight mb-8">
                        <span className="block">Automate Your Business</span>
                        <span className="block text-blue-600">Build Better Websites</span>
                        <span className="block">Get More Customers</span>
                    </h1>

                    <p className="text-lg lg:text-xl text-slate-600 mb-10 leading-relaxed max-w-2xl mx-auto">
                        Helping modern businesses scale with smart automation and high-performance websites. We bridge the gap between technology and growth.
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <a href="#contact" className="w-full sm:w-auto bg-blue-600 text-white px-8 py-4 rounded-2xl font-bold text-lg hover:bg-blue-700 transition-all shadow-xl hover:shadow-blue-200 flex items-center justify-center space-x-2">
                            <span>Book a Call Now</span>
                            <ArrowRight size={20} />
                        </a>
                        <a href="#work" className="w-full sm:w-auto bg-white text-slate-700 px-8 py-4 rounded-2xl font-bold text-lg border border-slate-200 hover:bg-slate-50 transition-all flex items-center justify-center">
                            View Our Work
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
