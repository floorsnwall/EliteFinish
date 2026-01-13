
import React from 'react';
import { Facebook, Instagram, Linkedin, Mail, MapPin, Phone } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-950 text-slate-400 py-20 px-4">
      <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-12">
        <div className="col-span-1 md:col-span-2">
          <span className="text-2xl font-bold text-white tracking-tighter block mb-6">
            ELITE<span className="text-blue-600">FINISH</span>
          </span>
          <p className="max-w-md mb-8 leading-relaxed">
            Founded on the principles of precision and integrity. We specialize in Luxury Finish services and expert Handyman repairs for discerning homeowners.
          </p>
          <div className="flex space-x-5">
            {[Facebook, Instagram, Linkedin].map((Icon, idx) => (
              <a key={idx} href="#" className="w-10 h-10 rounded-full border border-slate-800 flex items-center justify-center hover:bg-blue-600 hover:border-blue-600 transition-all text-white">
                <Icon className="w-5 h-5" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-white font-bold mb-6 uppercase tracking-widest text-sm">Services</h4>
          <ul className="space-y-4 text-sm">
            <li><a href="#" className="hover:text-blue-400 transition-colors">Luxury Finish</a></li>
            <li><a href="#" className="hover:text-blue-400 transition-colors">Cabinet Refinishing</a></li>
            <li><a href="#" className="hover:text-blue-400 transition-colors">Interior Painting</a></li>
            <li><a href="#" className="hover:text-blue-400 transition-colors">Handyman Services</a></li>
            <li><a href="#" className="hover:text-blue-400 transition-colors">Home Maintenance</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold mb-6 uppercase tracking-widest text-sm">Contact Us</h4>
          <ul className="space-y-4 text-sm">
            <li className="flex items-center space-x-3">
              <Phone className="w-4 h-4 text-blue-600" />
              <span>(555) 123-4567</span>
            </li>
            <li className="flex items-center space-x-3">
              <Mail className="w-4 h-4 text-blue-600" />
              <span>hello@elitefinish.com</span>
            </li>
            <li className="flex items-start space-x-3">
              <MapPin className="w-4 h-4 text-blue-600 shrink-0" />
              <span>123 Artisan Way,<br />Craft City, CA 90210</span>
            </li>
          </ul>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-slate-900 flex flex-col md:row justify-between items-center text-xs">
        <p>&copy; 2024 Elite Finish. All rights reserved.</p>
        <div className="flex space-x-6 mt-4 md:mt-0">
          <a href="#" className="hover:text-white">Privacy Policy</a>
          <a href="#" className="hover:text-white">Terms of Service</a>
          <a href="#" className="hover:text-white">Licensing</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
