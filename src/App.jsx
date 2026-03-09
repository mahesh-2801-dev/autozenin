import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import AutomationAI from './pages/AutomationAI';
import WebDevelopment from './pages/WebDevelopment';
import Marketing from './pages/Marketing';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';

function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="min-h-screen bg-slate-50 flex flex-col">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/services/automation-ai" element={<AutomationAI />} />
            <Route path="/services/web-development" element={<WebDevelopment />} />
            <Route path="/services/marketing" element={<Marketing />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
