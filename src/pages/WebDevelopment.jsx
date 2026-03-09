import React from 'react';
import { Layout, Globe, ShoppingCart, CheckCircle2, ArrowRight, Code } from 'lucide-react';

const WebDevelopment = () => {
    const features = [
        {
            title: 'Landing Pages',
            description: 'High-converting landing pages designed to turn visitors into customers with clean UI and modern aesthetics.',
            icon: Layout
        },
        {
            title: 'React Web Apps',
            description: 'Custom, scalable web applications built with React and modern frontend libraries for a seamless experience.',
            icon: Code
        },
        {
            title: 'E-commerce Websites',
            description: 'Fully functional online stores with secure payments, inventory management, and optimized checkout flows.',
            icon: ShoppingCart
        }
    ];

    const benefits = [
        'Mobile-first responsive design',
        'Lightning-fast load times for better SEO',
        'Custom features tailored to your needs',
        'Ongoing support and maintenance'
    ];

    return (
        <div className="pt-24 min-h-screen">
            {/* Service Hero */}
            <section className="py-20 bg-slate-900 text-white relative overflow-hidden">
                <div className="absolute top-0 left-0 w-96 h-96 bg-blue-900/20 rounded-full -translate-x-1/2 -translate-y-1/2 blur-3xl"></div>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="max-w-3xl">
                        <h1 className="text-5xl lg:text-6xl font-extrabold mb-6 leading-tight">Web Development</h1>
                        <p className="text-xl text-slate-400 leading-relaxed mb-8">
                            High-performance websites and web applications built with modern technologies. We don't just build websites; we build digital growth engines.
                        </p>
                        <button className="bg-blue-600 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-blue-700 transition-all flex items-center space-x-2 shadow-xl shadow-blue-900/20">
                            <span>View Projects</span>
                            <ArrowRight size={20} />
                        </button>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="py-24 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-3xl font-bold text-slate-900 mb-12 text-center">What We Build</h2>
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
                            <h2 className="text-3xl font-bold text-slate-900 mb-8">Performance & UX First</h2>
                            <div className="space-y-6">
                                {benefits.map((benefit, index) => (
                                    <div key={index} className="flex items-start space-x-4">
                                        <div className="mt-1 flex-shrink-0 w-6 h-6 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center">
                                            <CheckCircle2 size={16} />
                                        </div>
                                        <p className="text-lg text-slate-700">{benefit}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="bg-white p-10 rounded-[2.5rem] shadow-xl border border-slate-100 relative overflow-hidden">
                            <div className="absolute bottom-0 right-0 p-4 opacity-10">
                                <Globe size={120} />
                            </div>
                            <h3 className="text-2xl font-bold text-slate-900 mb-6">Need a website?</h3>
                            <p className="text-slate-600 mb-8 leading-relaxed">
                                From simple portfolios to complex SaaS platforms, we have the expertise to bring your vision to life. Let's build something amazing together.
                            </p>
                            <button className="w-full bg-slate-900 text-white py-4 rounded-xl font-bold text-lg hover:bg-slate-800 transition-all shadow-lg">
                                Book Consultation
                            </button>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default WebDevelopment;
