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
                                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.8 }}
                                className={`grid grid-cols-1 lg:grid-cols-2 gap-16 items-center`}
                            >
                                <div className={index % 2 !== 0 ? 'lg:order-2' : ''}>
                                    <div className={`w-16 h-16 ${service.lightColor} ${service.textColor} rounded-2xl flex items-center justify-center mb-8 shadow-sm`}>
                                        <service.icon size={32} />
                                    </div>
                                    <h2 className="text-4xl font-bold text-slate-900 mb-6">{service.title}</h2>
                                    <p className="text-xl text-slate-600 mb-8 leading-relaxed">
                                        {service.description}
                                    </p>
                                    <ul className="space-y-4 mb-10">
                                        {service.features.map((feature, fIdx) => (
                                            <li key={fIdx} className="flex items-center text-slate-700 font-medium">
                                                <CheckCircle2 size={20} className="text-emerald-500 mr-3 shrink-0" />
                                                <span>{feature}</span>
                                            </li>
                                        ))}
                                    </ul>
                                    <Link 
                                        to={service.path}
                                        className={`inline-flex items-center ${service.color} text-white px-8 py-3.5 rounded-full font-bold shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all`}
                                    >
                                        Learn More
                                        <ArrowRight size={20} className="ml-2" />
                                    </Link>
                                </div>
                                <div className={`relative ${index % 2 !== 0 ? 'lg:order-1' : ''}`}>
                                    <div className={`absolute inset-0 ${service.color} opacity-5 rounded-[2.5rem] blur-2xl transform translate-y-8`}></div>
                                    <div className="bg-slate-50 border border-slate-100 rounded-[2.5rem] p-4 p-8 relative z-10 shadow-xl card-hover group h-[450px] flex items-center justify-center">
                                         <service.icon size={180} className={`${service.textColor} opacity-20 group-hover:scale-110 group-hover:rotate-6 transition-transform duration-700`} />
                                         <div className="absolute inset-0 flex items-center justify-center p-12">
                                             <div className="text-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                                                 <p className="text-lg font-bold text-slate-800">Transform your business with {service.title}</p>
                                             </div>
                                         </div>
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
