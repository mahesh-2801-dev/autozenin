import React from 'react';
import ServiceCard from './ServiceCard';
import { Cpu, Globe, Rocket } from 'lucide-react';

const ServicesSection = () => {
    const services = [
        {
            icon: Cpu,
            title: 'Automation & AI Agents',
            description: 'WhatsApp and workflow automations to respond to leads instantly. (Starts from ₹10,000)',
            path: '/services/automation-ai'
        },
        {
            icon: Globe,
            title: 'Web Development',
            description: 'Modern, mobile-first, SEO-optimized sites. (Starts from ₹8,000)',
            path: '/services/web-development'
        },
        {
            icon: Rocket,
            title: 'Digital Marketing',
            description: 'Ads and SEO for consistent monthly growth. (Starts from ₹8,000/mo)',
            path: '/services/marketing'
        }
    ];

    return (
        <section id="services" className="py-24 bg-slate-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-bold text-slate-900 mb-4">Our Services</h2>
                    <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                        Comprehensive digital solutions tailored to help your business thrive in the modern era.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {services.map((service, index) => (
                        <ServiceCard key={index} {...service} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ServicesSection;
