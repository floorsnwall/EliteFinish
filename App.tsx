
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ServiceCard from './components/ServiceCard';
import Portfolio from './components/Portfolio';
import ConsultantAI from './components/ConsultantAI';
import Footer from './components/Footer';
import Snowfall from './components/Snowfall';
import { SERVICES, REVIEWS, ICON_MAP } from './constants';
import { Star, ShieldCheck, Trophy, ThumbsUp, Snowflake } from 'lucide-react';

const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState('home');
  
  const isSnowSeason = () => {
    const month = new Date().getMonth();
    return month === 11 || month === 0 || month === 1;
  };

  const [snowEnabled, setSnowEnabled] = useState(isSnowSeason());

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'services', 'consultant', 'portfolio', 'contact'];
      const scrollPos = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element && scrollPos >= element.offsetTop && scrollPos < element.offsetTop + element.offsetHeight) {
          setActiveSection(section);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen relative">
      {snowEnabled && <Snowfall />}
      
      <button 
        onClick={() => setSnowEnabled(!snowEnabled)}
        className={`fixed bottom-6 right-6 z-[60] flex items-center space-x-2 px-4 py-3 rounded-full font-bold text-sm shadow-2xl transition-all active:scale-95 ${
          snowEnabled 
          ? 'bg-blue-600 text-white' 
          : 'bg-white text-slate-600 border border-slate-200'
        }`}
      >
        <Snowflake className={`w-4 h-4 ${snowEnabled ? 'animate-spin-slow' : ''}`} />
        <span>Happy Holidays</span>
      </button>

      <Navbar activeSection={activeSection} />
      
      <main>
        <section id="home">
          <Hero />
        </section>

        {/* Value Props - Immediately after Hero for credibility */}
        <section className="py-12 bg-white border-b border-slate-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {[
                { icon: <ShieldCheck className="w-8 h-8 text-blue-600" />, text: "Fully Licensed & Insured" },
                { icon: <Star className="w-8 h-8 text-amber-500" />, text: "5-Star Rated Service" },
                { icon: <Trophy className="w-8 h-8 text-blue-600" />, text: "Award Winning Craft" },
                { icon: <ThumbsUp className="w-8 h-8 text-emerald-500" />, text: "Satisfaction Guaranteed" }
              ].map((prop, idx) => (
                <div key={idx} className="flex flex-col items-center text-center space-y-2">
                  {prop.icon}
                  <span className="font-semibold text-sm text-slate-700">{prop.text}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Services */}
        <section id="services" className="py-24 bg-slate-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">Luxury Finish & Handyman Services</h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto font-medium">
              Precision finishing and expert maintenance. We handle everything from artisan refinishing to complex home repairs.
            </p>
          </div>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-3 gap-8">
            {SERVICES.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        </section>

        {/* AI Consultant - Moved here, right above Portfolio */}
        <section id="consultant" className="py-24 bg-slate-900 text-white overflow-hidden relative">
          <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-96 h-96 bg-emerald-600/10 rounded-full blur-3xl"></div>
          
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-10 text-white tracking-tight">AI quote estimator</h2>
            <div className="bg-white rounded-[2rem] p-1 shadow-2xl overflow-hidden ring-4 ring-white/10">
              <ConsultantAI />
            </div>
          </div>
        </section>

        {/* Portfolio */}
        <section id="portfolio" className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">Craftsmanship in Action</h2>
              <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                Explore our recent luxury finish and specialized home maintenance projects.
              </p>
            </div>
            <Portfolio />
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-24 bg-slate-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-center mb-12">What Our Clients Say</h2>
            <div className="grid md:grid-cols-2 gap-8">
              {REVIEWS.map((review) => (
                <div key={review.id} className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 italic text-slate-700 relative">
                  <span className="absolute top-4 right-8 text-6xl text-slate-100 font-serif leading-none">"</span>
                  <p className="mb-6 relative z-10">{review.comment}</p>
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-bold text-slate-900">{review.name}</h4>
                      <p className="text-sm text-slate-500">{review.role}</p>
                    </div>
                    <div className="flex text-amber-400">
                      {[...Array(review.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-current" />
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact CTA */}
        <section id="contact" className="py-24 bg-blue-600 text-white">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Ready for a Transformation?</h2>
            <p className="text-xl text-blue-100 mb-10">
              Contact us today for a free on-site consultation and guaranteed quote.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <a href="tel:1234567890" className="bg-white text-blue-600 px-8 py-4 rounded-xl font-bold hover:bg-blue-50 transition-colors flex items-center justify-center space-x-2">
                <ICON_MAP.Clock className="w-5 h-5" />
                <span>Call (555) 123-4567</span>
              </a>
              <button className="bg-blue-700 text-white border border-blue-400 px-8 py-4 rounded-xl font-bold hover:bg-blue-800 transition-colors">
                Book Site Visit
              </button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default App;
