
import React from 'react';
import { Service } from '../types';
import { ICON_MAP } from '../constants';

interface ServiceCardProps {
  service: Service;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ service }) => {
  const Icon = ICON_MAP[service.icon];

  return (
    <div className="group bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">
      <div className="h-64 overflow-hidden relative">
        <img 
          src={service.image} 
          alt={service.title} 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-slate-900/20 group-hover:bg-transparent transition-colors"></div>
        <div className="absolute bottom-6 left-6">
          <div className="bg-white p-3 rounded-2xl shadow-lg">
            <Icon className="w-8 h-8 text-blue-600" />
          </div>
        </div>
      </div>
      <div className="p-8">
        <h3 className="text-2xl font-bold text-slate-900 mb-4">{service.title}</h3>
        <p className="text-slate-600 mb-6 leading-relaxed">
          {service.description}
        </p>
        <div className="space-y-3">
          {service.features.map((feature, i) => (
            <div key={i} className="flex items-center text-sm font-medium text-slate-700">
              <ICON_MAP.CheckCircle className="w-4 h-4 text-emerald-500 mr-3" />
              {feature}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ServiceCard;
