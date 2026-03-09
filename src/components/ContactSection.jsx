import React from 'react';
import ContactForm from './ContactForm';
import { Mail, MessageCircle, MapPin } from 'lucide-react';

const ContactSection = () => {
    const contactMethods = [
        {
            icon: MessageCircle,
            title: 'WhatsApp',
            value: '+91 9876543210',
            color: 'bg-green-50 text-green-600'
        },
        {
            icon: Mail,
            title: 'Email',
            value: 'hello@autozenin.com',
            color: 'bg-blue-50 text-blue-600'
        }
    ];

    return (
        <section id="contact" className="py-24 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
                    <div>
                        <h2 className="text-4xl font-bold text-slate-900 mb-6">Let's Talk Business</h2>
                        <p className="text-lg text-slate-600 mb-10">
                            Have a project in mind? We'd love to hear from you. Fill out the form or reach out directly via one of our channels.
                        </p>

                        <div className="space-y-6">
                            {contactMethods.map((method, index) => (
                                <div key={index} className="flex items-center space-x-5 p-6 rounded-2xl border border-slate-100 hover:border-blue-100 transition-colors">
                                    <div className={`w-14 h-14 rounded-xl flex items-center justify-center ${method.color}`}>
                                        <method.icon size={26} />
                                    </div>
                                    <div>
                                        <h3 className="text-sm font-bold text-slate-500 uppercase tracking-wider">{method.title}</h3>
                                        <p className="text-xl font-bold text-slate-900">{method.value}</p>
                                    </div>
                                </div>
                            ))}

                            <div className="p-6 rounded-2xl bg-slate-50 flex items-start space-x-5">
                                <MapPin className="text-slate-400 mt-1" size={24} />
                                <div>
                                    <h3 className="text-sm font-bold text-slate-500 uppercase tracking-wider">Office</h3>
                                    <p className="text-slate-700">Digital Park, Bangalore, India</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="relative">
                        {/* Background blur for form */}
                        <div className="absolute -top-10 -right-10 w-40 h-40 bg-blue-100 rounded-full blur-3xl opacity-50"></div>
                        <ContactForm />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ContactSection;
