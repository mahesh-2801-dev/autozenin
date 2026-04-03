import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-slate-900 text-white pt-16 pb-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
                    {/* Logo & Info */}
                    <div className="space-y-6">
                        <Link to="/" className="text-2xl font-bold tracking-tight">
                            Autozenin
                        </Link>
                        <p className="text-slate-400 max-w-xs">
                            Helping modern businesses scale with smart automation and high-performance websites.
                        </p>
                    </div>

                    <div className="space-y-4">
                        <h3 className="text-lg font-semibold uppercase tracking-widest text-xs text-slate-500">Company</h3>
                        <ul className="space-y-3">
                            <li><Link to="/about" className="text-slate-400 hover:text-white transition-colors font-medium">About Us</Link></li>
                            <li><Link to="/services" className="text-slate-400 hover:text-white transition-colors font-medium">Services</Link></li>
                            <li><Link to="/contact" className="text-slate-400 hover:text-white transition-colors font-medium">Contact</Link></li>
                        </ul>
                    </div>

                    {/* Legal */}
                    <div className="space-y-4">
                        <h3 className="text-lg font-semibold">Legal</h3>
                        <ul className="space-y-2">
                            <li><a href="#" className="text-slate-400 hover:text-white transition-colors">Privacy Policy</a></li>
                            <li><a href="#" className="text-slate-400 hover:text-white transition-colors">Terms of Service</a></li>
                        </ul>
                    </div>

                    {/* Connect */}
                    <div className="space-y-4">
                        <h3 className="text-lg font-semibold">Connect</h3>
                        <ul className="space-y-2">
                            <li><a href="#" className="text-slate-400 hover:text-white transition-colors">LinkedIn</a></li>
                            <li><a href="#" className="text-slate-400 hover:text-white transition-colors">Twitter</a></li>
                            <li><a href="#" className="text-slate-400 hover:text-white transition-colors">Instagram</a></li>
                        </ul>
                    </div>
                </div>

                <div className="pt-8 border-t border-slate-800 text-center text-slate-500 text-sm">
                    <p>© 2026 Autozenin. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
