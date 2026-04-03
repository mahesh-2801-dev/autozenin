import React from 'react';
import { Globe, Rocket, CheckCircle2, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const Services = () => {
    const services = [
        {
            icon: Globe,
            title: 'Web Development',
            description: 'We build high-performance, responsive websites tailored to your business needs.',
            features: [
                'Custom React.js Development',
                'E-commerce Solutions',
                'SEO Optimization',
                'Progressive Web Apps (PWA)',
                'Performance Tuning'
            ],
            color: 'bg-blue-600',
            lightColor: 'bg-blue-50',
            textColor: 'text-blue-600',
            path: '/services/web-development'
        },
        {
            icon: Rocket,
            title: 'Digital Marketing',
            description: 'Strategically grow your online presence and reach your target audience effectively.',
            features: [
                'Social Media Marketing',
                'Search Engine Optimization (SEO)',
                'Content Strategy',
                'Pay-Per-Click (PPC) Ads',
                'Analytics & Reporting'
            ],
            color: 'bg-violet-600',
            lightColor: 'bg-violet-50',
            textColor: 'text-violet-600',
            path: '/services/marketing'
        }
    ];

    return (
        <div className="pt-20 pb-24">
            {/* Page Header */}
            <section className="py-24 bg-slate-50 border-b border-slate-200">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                    >
                        <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6">Our Services</h1>
                        <p className="text-xl text-slate-600 max-w-2xl mx-auto">
                            Powerful digital solutions designed to accelerate your growth and scale your business.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Services List */}
            <section className="py-24 bg-white overflow-hidden">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="space-y-32">
                        {services.map((service, index) => (
                            <motion.div 
                                key={index}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.8 }}
                                className="bg-slate-50 border border-slate-100 rounded-[3rem] p-12 lg:p-20 relative overflow-hidden"
                            >
                                {/* Background accent */}
                                <div className={`absolute top-0 right-0 w-64 h-64 ${service.lightColor} opacity-50 rounded-bl-[200px] -mr-20 -mt-20`}></div>
                                
                                <div className="max-w-3xl mx-auto flex flex-col md:flex-row gap-12 md:gap-20 items-center md:items-start text-center md:text-left relative z-10">
                                    <div className={`w-24 h-24 ${service.lightColor} ${service.textColor} rounded-3xl flex items-center justify-center shrink-0 shadow-lg shadow-black/5`}>
                                        <service.icon size={48} />
                                    </div>
                                    
                                    <div className="flex-grow">
                                        <h2 className="text-4xl font-black text-slate-900 mb-6 tracking-tight">{service.title}</h2>
                                        <p className="text-xl text-slate-600 mb-10 leading-relaxed font-medium">
                                            {service.description}
                                        </p>
                                        
                                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-8 mb-12">
                                            {service.features.map((feature, fIdx) => (
                                                <li key={fIdx} className="flex items-center text-slate-700 font-bold text-sm">
                                                    <CheckCircle2 size={18} className="text-emerald-500 mr-3 shrink-0" />
                                                    <span>{feature}</span>
                                                </li>
                                            ))}
                                        </ul>
                                        
                                        <Link 
                                            to={service.path}
                                            className={`inline-flex items-center ${service.color} text-white px-10 py-5 rounded-full font-black shadow-2xl shadow-${service.textColor}/20 hover:shadow-xl hover:-translate-y-1 transition-all uppercase tracking-widest text-xs`}
                                        >
                                            Learn More
                                            <ArrowRight size={18} className="ml-3" />
                                        </Link>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-24 bg-slate-900 mx-4 md:mx-12 rounded-[3rem] text-white">
                <div className="max-w-4xl mx-auto px-4 text-center">
                    <h2 className="text-3xl md:text-5xl font-bold mb-8">Ready to start your project?</h2>
                    <p className="text-xl text-slate-400 mb-12">
                        Get a free consultation today and find out how we can help your business grow.
                    </p>
                    <Link to="/contact" className="btn-primary inline-block">
                        Get Started Now
                    </Link>
                </div>
            </section>
        </div>
    );
};

export default Services;
