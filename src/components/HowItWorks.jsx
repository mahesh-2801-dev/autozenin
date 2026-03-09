import React from 'react';
import { MessageSquare, Target, Zap } from 'lucide-react';

const HowItWorks = () => {
    const steps = [
        {
            icon: MessageSquare,
            title: 'Share Your Vision',
            description: 'We start with a deep dive into your goals, challenges, and target audience.',
            stepNum: '01'
        },
        {
            icon: Target,
            title: 'Plan the Strategy',
            description: 'Our team crafts a custom roadmap including design, tech stack, and marketing approach.',
            stepNum: '02'
        },
        {
            icon: Zap,
            title: 'Launch and Grow',
            description: 'We execute the plan, polish the details, and help you scale your results.',
            stepNum: '03'
        }
    ];

    return (
        <section id="how-it-works" className="py-24 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-20">
                    <h2 className="text-4xl font-bold text-slate-900 mb-4">How to Get Started</h2>
                    <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                        A simple 3-step process to transform your business digitally.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 relative">
                    {/* Connector line for desktop */}
                    <div className="hidden lg:block absolute top-1/2 left-0 w-full h-0.5 bg-slate-100 -translate-y-1/2 z-0"></div>

                    {steps.map((step, index) => (
                        <div key={index} className="relative z-10 flex flex-col items-center text-center group">
                            <div className="w-20 h-20 bg-white border-2 border-slate-100 rounded-full flex items-center justify-center text-blue-600 mb-8 group-hover:border-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300 shadow-sm relative">
                                <step.icon size={32} />
                                <span className="absolute -top-2 -right-2 bg-slate-900 text-white text-xs font-bold w-7 h-7 rounded-full flex items-center justify-center border-4 border-white">
                                    {step.stepNum}
                                </span>
                            </div>
                            <h3 className="text-2xl font-bold text-slate-900 mb-4">{step.title}</h3>
                            <p className="text-slate-600 leading-relaxed max-w-xs transition-all">
                                {step.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default HowItWorks;
