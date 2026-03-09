import React from 'react';
import { ArrowRight } from 'lucide-react';

const CTASection = () => {
    return (
        <section className="py-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="bg-slate-900 rounded-[3rem] p-12 lg:p-20 text-center relative overflow-hidden shadow-2xl">
                    {/* Decorative elements */}
                    <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
                    <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-600/10 rounded-full translate-y-1/2 -translate-x-1/2 blur-3xl"></div>

                    <div className="relative z-10 max-w-3xl mx-auto">
                        <h2 className="text-4xl lg:text-5xl font-extrabold text-white mb-8 leading-tight">
                            You're at the end — <br />
                            <span className="text-blue-400">now let's build something that actually works.</span>
                        </h2>
                        <p className="text-slate-400 text-lg mb-10 max-w-xl mx-auto">
                            Stop waiting for the perfect moment. Let's start automating your growth today with smart tech and better design.
                        </p>
                        <button className="bg-white text-slate-900 px-10 py-5 rounded-2xl font-bold text-xl hover:bg-blue-50 transition-all flex items-center justify-center space-x-3 mx-auto shadow-xl">
                            <span>Start a Project</span>
                            <ArrowRight size={22} />
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default CTASection;
