import React from 'react';
import { ShieldCheck, Flag, Zap, Search } from 'lucide-react';

const WhyChoose = () => {
    const features = [
        {
            icon: ShieldCheck,
            title: 'Real Solutions',
            description: 'We don\'t just sell services; we solve business problems with practical technology.'
        },
        {
            icon: Flag,
            title: 'Indian Context',
            description: 'Deep understanding of local markets, consumer behavior, and WhatsApp-driven business.'
        },
        {
            icon: Zap,
            title: 'Speed',
            description: 'We prioritize rapid deployment without compromising on quality or performance.'
        },
        {
            icon: Search,
            title: 'Transparency',
            description: 'Clear communication, honest pricing, and data-driven insights at every step.'
        }
    ];

    return (
        <section id="why-us" className="py-24 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-bold text-slate-900 mb-4">Why Choose Autozenin</h2>
                    <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                        We combine global tech standards with local business expertise.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {features.map((feature, index) => (
                        <div key={index} className="p-8 rounded-3xl bg-slate-50 border border-slate-100 hover:bg-white hover:border-blue-100 hover:shadow-xl hover:shadow-blue-50 transition-all duration-300">
                            <div className="text-blue-600 mb-6">
                                <feature.icon size={36} />
                            </div>
                            <h3 className="text-xl font-bold text-slate-900 mb-3">{feature.title}</h3>
                            <p className="text-slate-600 leading-relaxed text-sm">
                                {feature.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default WhyChoose;
