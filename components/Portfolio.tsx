
import React, { useState } from 'react';
import { PORTFOLIO } from '../constants';

const Portfolio: React.FC = () => {
  const [filter, setFilter] = useState<'all' | 'painting' | 'handyman'>('all');

  // Fix: Removed impossible comparison with 'flooring' which is not a valid 'Project' category.
  // When filter is 'all', we want to show the entire PORTFOLIO.
  const filteredProjects = filter === 'all' 
    ? PORTFOLIO 
    : PORTFOLIO.filter(p => p.category === filter);

  return (
    <div>
      <div className="flex justify-center space-x-4 mb-12">
        {(['all', 'painting', 'handyman'] as const).map((cat) => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`px-6 py-2 rounded-full text-sm font-bold uppercase tracking-wider transition-all ${
              filter === cat 
                ? 'bg-slate-900 text-white shadow-lg' 
                : 'bg-slate-100 text-slate-500 hover:bg-slate-200'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {filteredProjects.map((project) => (
          <div 
            key={project.id} 
            className="relative h-[400px] rounded-3xl overflow-hidden group cursor-pointer"
          >
            <img 
              src={project.image} 
              alt={project.title} 
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8 text-white">
              <h4 className="text-2xl font-bold mb-2">{project.title}</h4>
              <p className="text-sm text-slate-300 font-light leading-relaxed">
                {project.description}
              </p>
            </div>
            {/* Tag Overlay */}
            <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm text-slate-900 text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full shadow-lg">
              {project.category}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Portfolio;
