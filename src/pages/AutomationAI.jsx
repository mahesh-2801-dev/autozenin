import React from 'react';
import { Bot, MessageSquare, Zap, CheckCircle2, ArrowRight } from 'lucide-react';

const AutomationAI = () => {
    const features = [
        {
            title: 'WhatsApp Automation',
            description: 'Engage customers where they are. Automate replies, appointment booking, and order tracking on WhatsApp.',
            icon: MessageSquare
        },
        {
            title: 'AI Chatbots',
            description: '24/7 intelligent support that understands intent and handles routine queries without human intervention.',
            icon: Bot
        },
        {
            title: 'Workflow Automation',
            description: 'Connect your favorite tools and eliminate manual data entry with custom Zapier and Make integrations.',
            icon: Zap
        }
    ];

    const benefits = [
        'Reduced operational costs by up to 50%',
        'Faster response times for better customer satisfaction',
        'Eliminate human error in repetitive tasks',
        'Scale your business without increasing headcount'
    ];

    return (
        <div className="pt-24 min-h-screen">
            {/* Service Hero */}
            <section className="py-20 bg-blue-600 text-white relative overflow-hidden">
                <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500 rounded-full translate-x-1/2 -translate-y-1/2 blur-3xl opacity-50"></div>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="max-w-3xl">
                        <h1 className="text-5xl lg:text-6xl font-extrabold mb-6 leading-tight">Automation & AI</h1>
                        <p className="text-xl text-blue-100 leading-relaxed mb-8">
                            Helping modern businesses scale with smart automation and AI solutions. We build systems that work for you, so you can focus on building your business.
                        </p>
                        <button className="bg-white text-blue-600 px-8 py-4 rounded-xl font-bold text-lg hover:bg-blue-50 transition-all flex items-center space-x-2 shadow-xl shadow-blue-900/20">
                            <span>Get a Free Audit</span>
                            <ArrowRight size={20} />
                        </button>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="py-24 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-3xl font-bold text-slate-900 mb-12 text-center">Core Features</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {features.map((feature, index) => (
                            <div key={index} className="p-10 rounded-3xl bg-slate-50 border border-slate-100 hover:shadow-xl transition-all h-full">
                                <div className="w-14 h-14 bg-blue-600 text-white rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-blue-200">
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
                            <h2 className="text-3xl font-bold text-slate-900 mb-8">Why Automate?</h2>
                            <div className="space-y-6">
                                {benefits.map((benefit, index) => (
                                    <div key={index} className="flex items-start space-x-4">
                                        <div className="mt-1 flex-shrink-0 w-6 h-6 rounded-full bg-green-100 text-green-600 flex items-center justify-center">
                                            <CheckCircle2 size={16} />
                                        </div>
                                        <p className="text-lg text-slate-700">{benefit}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="bg-white p-10 rounded-[2.5rem] shadow-xl border border-slate-100 relative overflow-hidden">
                            <div className="absolute top-0 right-0 p-4 opacity-10">
                                <Bot size={120} />
                            </div>
                            <h3 className="text-2xl font-bold text-slate-900 mb-6">Ready to scale?</h3>
                            <p className="text-slate-600 mb-8 leading-relaxed">
                                Join 50+ businesses that have optimized their operations with our AI solutions. Let's see how much time and money we can save you.
                            </p>
                            <button className="w-full bg-blue-600 text-white py-4 rounded-xl font-bold text-lg hover:bg-blue-700 transition-all shadow-lg shadow-blue-100">
                                Book Consultation
                            </button>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default AutomationAI;
