import React from 'react';
import { Mail, MessageCircle, MapPin, ExternalLink } from 'lucide-react';

const ContactSection = () => {
    const contactMethods = [
        {
            icon: MessageCircle,
            title: 'WhatsApp',
            value: '+91 9346863340',
            link: 'https://wa.me/919346863340',
            color: 'bg-green-50 text-green-600'
        },
        {
            icon: Mail,
            title: 'Email',
            value: 'contact@autozenin.com',
            link: 'https://mail.google.com/mail/?view=cm&fs=1&to=contact@autozenin.com',
            color: 'bg-blue-50 text-blue-600'
        }
    ];

    return (
        <section id="contact" className="py-24 bg-slate-50">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <h2 className="text-4xl font-bold text-slate-900 mb-6">Let's Talk Business</h2>
                <p className="text-lg text-slate-600 mb-12 max-w-2xl mx-auto">
                    Have a project in mind or looking to automate your workflow? Reach out directly via WhatsApp or Email. We respond quickly!
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
                    {contactMethods.map((method, index) => (
                        <a 
                            key={index} 
                            href={method.link} 
                            target="_blank" 
                            rel="noopener noreferrer" 
                            className="flex flex-col items-center p-10 rounded-3xl bg-white shadow-sm border border-slate-100 hover:shadow-xl hover:border-blue-100 transition-all duration-300 group"
                        >
                            <div className={`w-20 h-20 rounded-[1.5rem] flex items-center justify-center mb-6 shadow-sm group-hover:scale-110 group-hover:-translate-y-2 transition-transform duration-300 ${method.color}`}>
                                <method.icon size={40} />
                            </div>
                            <h3 className="text-sm font-bold text-slate-500 uppercase tracking-widest mb-3">{method.title}</h3>
                            <p className="text-2xl font-bold text-slate-900 mb-6 group-hover:text-blue-600 transition-colors">{method.value}</p>
                            <div className="text-blue-600 font-bold flex items-center space-x-2 bg-blue-50 px-6 py-3 rounded-full opacity-90 group-hover:opacity-100 transition-all shadow-sm group-hover:shadow-md">
                                <span>Connect Now</span>
                                <ExternalLink size={18} />
                            </div>
                        </a>
                    ))}
                </div>

                <div className="inline-flex items-center space-x-5 p-5 rounded-[2rem] bg-white border border-slate-200 shadow-sm mx-auto">
                    <div className="w-14 h-14 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 shadow-inner">
                        <MapPin size={28} />
                    </div>
                    <div className="text-left pr-8">
                        <h3 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-1">Based In</h3>
                        <p className="text-lg font-bold text-slate-900 leading-tight">Vijayawada, India</p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ContactSection;
