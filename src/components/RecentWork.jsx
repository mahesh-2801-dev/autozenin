import React from 'react';
import { ExternalLink } from 'lucide-react';

const RecentWork = () => {
    const projects = [
        {
            title: 'WhatsApp Lead Follow-Up Automation',
            description: 'Instant lead engagement and automated follow-ups via WhatsApp.',
            image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&q=80&w=800',
            tags: ['WhatsApp', 'Automation']
        },
        {
            title: 'Automated Lead Collection CRM',
            description: 'Centralized lead management system with automatic data entry and tracking.',
            image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800',
            tags: ['CRM', 'Data']
        },
        {
            title: 'Business Analytics Dashboards',
            description: 'Real-time performance tracking and actionable business insights.',
            image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800',
            tags: ['Analytics', 'Dashboard']
        }
    ];

    return (
        <section id="work" className="py-24 bg-slate-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
                    <div className="max-w-2xl">
                        <h2 className="text-4xl font-bold text-slate-900 mb-4">Recent Work</h2>
                        <p className="text-lg text-slate-600">
                            We use real systems (no mockups), understand Indian payment/WhatsApp ecosystems, and provide direct access to the builders.
                        </p>
                    </div>
                    <button className="inline-flex items-center space-x-2 text-blue-600 font-bold hover:underline">
                        <span>View All Projects</span>
                        <ExternalLink size={20} />
                    </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                    {projects.map((project, index) => (
                        <div key={index} className="group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 border border-slate-100 flex flex-col">
                            <div className="h-64 overflow-hidden relative">
                                <img
                                    src={project.image}
                                    alt={project.title}
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                />
                                <div className="absolute top-4 left-4 flex gap-2">
                                    {project.tags.map((tag, t) => (
                                        <span key={t} className="px-3 py-1 bg-white/90 backdrop-blur text-xs font-bold rounded-full text-slate-800 shadow-sm">
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </div>
                            <div className="p-8 pb-10">
                                <h3 className="text-2xl font-bold text-slate-900 mb-4 group-hover:text-blue-600 transition-colors">{project.title}</h3>
                                <p className="text-slate-600 leading-relaxed mb-6">
                                    {project.description}
                                </p>
                                <div className="mt-auto">
                                    <button className="text-sm font-bold text-slate-900 border-b-2 border-slate-900 pb-0.5 hover:text-blue-600 hover:border-blue-600 transition-all">
                                        View Case Study
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default RecentWork;
