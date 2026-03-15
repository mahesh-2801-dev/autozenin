import React from 'react';
import Hero from '../components/Hero';
import AboutSection from '../components/AboutSection';
import ServicesSection from '../components/ServicesSection';
import HowItWorks from '../components/HowItWorks';
import RecentWork from '../components/RecentWork';
import WhyChoose from '../components/WhyChoose';
import Testimonials from '../components/Testimonials';
import CTASection from '../components/CTASection';
import ContactSection from '../components/ContactSection';

const Home = () => {
    return (
        <div className="flex flex-col">
            <Hero />
            <AboutSection />
            <ServicesSection />
            <HowItWorks />
            <RecentWork />
            <WhyChoose />
            <Testimonials />
            <CTASection />
            <ContactSection />
        </div>
    );
};

export default Home;
