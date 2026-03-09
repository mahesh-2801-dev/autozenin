import React from 'react';
import { Target, Search, Share2, CheckCircle2, ArrowRight, TrendingUp } from 'lucide-react';

const Marketing = () => {
    const features = [
        {
            title: 'Google Ads',
            description: 'Highly targeted search and display campaigns designed to bring you high-intent leads and sales immediately.',
            icon: Target
        },
        {
            title: 'SEO Optimization',
            description: 'Long-term organic growth strategy to help your business rank higher on Google search results.',
            icon: Search
        },
        {
            title: 'Social Media',
            description: 'Dynamic social media marketing campaigns across Meta, LinkedIn, and Instagram to build brand awareness.',
            icon: Share2
        }
    ];

    const benefits = [
        'Data-driven decision making',
        'Weekly reports and transparent performance tracking',
        'Better ROI compared to traditional marketing',
        'Custom audience targeting'
    ];

    return (
        <div className="pt-24 min-h-screen">
            {/* Service Hero */}
            <section className="py-20 bg-indigo-600 text-white relative overflow-hidden">
                <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-500 rounded-full translate-x-1/2 -translate-y-1/2 blur-3xl opacity-50"></div>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="max-w-3xl">
                        <h1 className="text-5xl lg:text-6xl font-extrabold mb-6 leading-tight">Digital Marketing</h1>
                        <p className="text-xl text-indigo-100 leading-relaxed mb-8">
                            Strategic marketing solutions to help you get more customers and grow your brand. We focus on ROI and measurable growth, not just vanity metrics.
                        </p>
                        <button className="bg-white text-indigo-600 px-8 py-4 rounded-xl font-bold text-lg hover:bg-indigo-50 transition-all flex items-center space-x-2 shadow-xl shadow-indigo-900/20">
                            <span>Start Growing</span>
                            <ArrowRight size={20} />
                        </button>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="py-24 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-3xl font-bold text-slate-900 mb-12 text-center">Growth Channels</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {features.map((feature, index) => (
                            <div key={index} className="p-10 rounded-3xl bg-slate-50 border border-slate-100 hover:shadow-xl transition-all h-full">
                                <div className="w-14 h-14 bg-indigo-600 text-white rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-indigo-200">
                                    <feature.icon size={28} />
                                </div>
                                <h3 className="text-2xl font-bold text-slate-900 mb-4">{feature.title}</h3>
                                <p className="text-slate-600 leading-relaxed">{feature.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Benefits Section */}
            <section className="py-24 bg-slate-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <div>
                            <h2 className="text-3xl font-bold text-slate-900 mb-8">Data-Driven Growth</h2>
                            <div className="space-y-6">
                                {benefits.map((benefit, index) => (
                                    <div key={index} className="flex items-start space-x-4">
                                        <div className="mt-1 flex-shrink-0 w-6 h-6 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center">
                                            <CheckCircle2 size={16} />
                                        </div>
                                        <p className="text-lg text-slate-700">{benefit}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="bg-white p-10 rounded-[2.5rem] shadow-xl border border-slate-100 relative overflow-hidden">
                            <div className="absolute top-0 right-0 p-4 opacity-10">
                                <TrendingUp size={120} />
                            </div>
                            <h3 className="text-2xl font-bold text-slate-900 mb-6">Want more leads?</h3>
                            <p className="text-slate-600 mb-8 leading-relaxed">
                                Whether you need immediate results with Ads or long-term growth with SEO, we have the strategy to get you there. Let's discuss your targets.
                            </p>
                            <button className="w-full bg-indigo-600 text-white py-4 rounded-xl font-bold text-lg hover:bg-indigo-700 transition-all shadow-lg">
                                Book Consultation
                            </button>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Marketing;
