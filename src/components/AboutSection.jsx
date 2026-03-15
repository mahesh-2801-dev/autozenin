import React from 'react';
import { Users, Code, Cpu } from 'lucide-react';

const AboutSection = () => {
    return (
        <section id="about" className="py-24 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <div>
                        <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-blue-50 text-blue-700 text-sm font-semibold mb-6 border border-blue-100">
                            <Users size={16} />
                            <span>About Autozenin</span>
                        </div>
                        <h2 className="text-4xl font-bold text-slate-900 mb-6">Who We Are</h2>
                        <p className="text-xl text-slate-600 leading-relaxed mb-6 font-medium">
                            A small team from Vijayawada building real technology for real businesses.
                        </p>
                        <p className="text-lg text-slate-600 leading-relaxed mb-10">
                            We believe that automation and a strong online presence shouldn't be complicated or overly expensive. We are dedicated to providing clear, effective solutions without the jargon to help local and global businesses scale effortlessly.
                        </p>

                        <h3 className="text-2xl font-bold text-slate-900 mb-6">What We Do</h3>
                        <div className="space-y-8">
                            <div className="flex items-start">
                                <div className="mt-1 bg-blue-100 text-blue-600 p-3 rounded-xl mr-5 shadow-sm">
                                    <Code size={24} />
                                </div>
                                <div>
                                    <h4 className="font-bold text-slate-900 text-lg mb-2">Websites that Convert</h4>
                                    <p className="text-slate-600 leading-relaxed">We design and develop fast, modern, and SEO-optimized websites that actually generate leads for your business instead of just sitting there.</p>
                                </div>
                            </div>
                            <div className="flex items-start">
                                <div className="mt-1 bg-indigo-100 text-indigo-600 p-3 rounded-xl mr-5 shadow-sm">
                                    <Cpu size={24} />
                                </div>
                                <div>
                                    <h4 className="font-bold text-slate-900 text-lg mb-2">Smart Automations</h4>
                                    <p className="text-slate-600 leading-relaxed">From automated WhatsApp follow-ups to CRM integrations, we build systems to handle your routine inquiries and remove manual administrative work.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="relative">
                        <div className="absolute inset-0 bg-blue-600 rounded-[2.5rem] transform translate-x-4 translate-y-4 opacity-10"></div>
                        <img 
                            src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=800" 
                            alt="Our Team" 
                            className="rounded-[2.5rem] shadow-xl relative z-10 w-full object-cover h-[500px]"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default AboutSection;
