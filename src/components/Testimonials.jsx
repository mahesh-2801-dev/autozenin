import React from 'react';
import { Star } from 'lucide-react';

const Testimonials = () => {
    const reviews = [
        {
            name: 'Sarah Chen',
            position: 'Founder, EcoStay',
            review: 'Autozenin transformed our booking process with their WhatsApp automation. Our conversion rate increased by 40% in just two months!',
            rating: 5
        },
        {
            name: 'Arjun Mehta',
            position: 'CEO, TechFlow India',
            review: 'The React web app they built for us is lightning fast and exactly what we needed to scale. Highly professional team.',
            rating: 5
        },
        {
            name: 'Elena Rodriguez',
            position: 'Marketing Director, GloBrand',
            review: 'Their AI chatbot handles our customer queries around the clock. It\'s saved us countless hours of manual support.',
            rating: 5
        }
    ];

    return (
        <section className="py-24 bg-slate-50 overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-bold text-slate-900 mb-4">What Our Clients Say</h2>
                    <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                        Trusted by businesses to deliver high-impact digital solutions.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {reviews.map((item, index) => (
                        <div key={index} className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm flex flex-col hover:shadow-lg transition-all">
                            <div className="flex text-yellow-400 mb-6">
                                {[...Array(item.rating)].map((_, i) => (
                                    <Star key={i} size={18} fill="currentColor" />
                                ))}
                            </div>
                            <p className="text-slate-700 italic mb-8 leading-relaxed">
                                "{item.review}"
                            </p>
                            <div className="mt-auto pt-6 border-t border-slate-50">
                                <p className="font-bold text-slate-900">{item.name}</p>
                                <p className="text-sm text-slate-500">{item.position}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
