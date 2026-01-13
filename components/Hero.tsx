
import React from 'react';

const Hero: React.FC = () => {
  return (
    <div className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-slate-800">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center z-0 opacity-70 scale-105"
        style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1589939705384-5185138a04b9?auto=format&fit=crop&q=80&w=2000)' }}
      ></div>
      {/* Lightened Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-800/20 to-transparent z-10"></div>

      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="animate-fade-in">
          <span className="inline-block py-1.5 px-5 rounded-full bg-blue-600 text-white text-xs font-bold uppercase tracking-widest mb-6 shadow-lg shadow-blue-500/20">
            Luxury Finish & Handyman Service
          </span>
          <h1 className="text-5xl md:text-8xl font-bold text-white mb-8 leading-[1.1] tracking-tight drop-shadow-2xl">
            Elevate Your <br /> 
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-300 to-emerald-300">Living Space</span>
          </h1>
          <p className="text-xl md:text-2xl text-white max-w-3xl mx-auto mb-12 font-medium drop-shadow-md">
            Award-winning craftsmanship for homeowners who demand excellence. Boutique interior finishes, expert home repairs, and premium maintenance.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <button 
              onClick={() => document.getElementById('consultant')?.scrollIntoView({ behavior: 'smooth' })}
              className="w-full sm:w-auto px-10 py-5 bg-white text-slate-900 font-bold rounded-2xl hover:bg-slate-100 transition-all hover:scale-105 shadow-2xl"
            >
              Get Free Estimate
            </button>
            <button 
              onClick={() => document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth' })}
              className="w-full sm:w-auto px-10 py-5 bg-blue-600/10 text-white font-bold rounded-2xl border-2 border-white/40 hover:bg-white/20 transition-all backdrop-blur-sm"
            >
              View Our Work
            </button>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 animate-bounce">
        <div className="w-1 h-12 rounded-full bg-gradient-to-b from-blue-400 to-transparent opacity-70"></div>
      </div>
    </div>
  );
};

export default Hero;
