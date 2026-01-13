
import React, { useState } from 'react';
import { getAIConsultation } from '../services/gemini';
import { AIResponse } from '../types';
import { Sparkles, Loader2, DollarSign, Calendar, Info } from 'lucide-react';

const ConsultantAI: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [response, setResponse] = useState<AIResponse | null>(null);
  
  const [formData, setFormData] = useState({
    type: 'Luxury Finish',
    area: '',
    condition: 'Good',
    vision: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.area || !formData.vision) return;

    setLoading(true);
    setError(null);
    try {
      const res = await getAIConsultation(
        formData.type,
        formData.area,
        formData.condition,
        formData.vision
      );
      setResponse(res);
    } catch (err) {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="text-slate-900 p-8 rounded-2xl">
      {!response ? (
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Service Type</label>
              <select 
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                value={formData.type}
                onChange={(e) => setFormData({...formData, type: e.target.value})}
              >
                <option>Luxury Finish</option>
                <option>Handyman Service</option>
                <option>Full Maintenance</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Current Condition</label>
              <select 
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                value={formData.condition}
                onChange={(e) => setFormData({...formData, condition: e.target.value})}
              >
                <option>Excellent</option>
                <option>Good</option>
                <option>Needs Detail Work</option>
                <option>Damaged Surfaces</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Area / Dimensions</label>
            <input 
              type="text"
              placeholder="e.g. Living room, 10x15 cabinet wall"
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
              value={formData.area}
              onChange={(e) => setFormData({...formData, area: e.target.value})}
              required
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Project Vision</label>
            <textarea 
              rows={3}
              placeholder="Describe the desired luxury finish or handyman task..."
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
              value={formData.vision}
              onChange={(e) => setFormData({...formData, vision: e.target.value})}
              required
            ></textarea>
          </div>

          {error && <p className="text-red-500 text-sm font-medium">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 text-white font-bold py-4 rounded-xl flex items-center justify-center space-x-2 hover:bg-blue-700 transition-all shadow-lg active:scale-95 disabled:opacity-50"
          >
            {loading ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : (
              <>
                <Sparkles className="w-5 h-5" />
                <span>Get Instant Estimate</span>
              </>
            )}
          </button>
        </form>
      ) : (
        <div className="space-y-8 animate-fade-in">
          <div className="flex justify-between items-start">
            <h3 className="text-2xl font-bold text-slate-900">Professional Review</h3>
            <button 
              onClick={() => setResponse(null)}
              className="text-blue-600 text-xs font-bold uppercase tracking-widest hover:underline"
            >
              Start Over
            </button>
          </div>

          <div className="bg-blue-50 p-6 rounded-2xl border border-blue-100">
            <div className="flex items-center space-x-2 text-blue-800 mb-3">
              <Info className="w-5 h-5" />
              <span className="font-bold">Consultant Advice</span>
            </div>
            <p className="text-blue-900 leading-relaxed text-sm">
              {response.advice}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="bg-emerald-50 p-6 rounded-2xl border border-emerald-100">
              <div className="flex items-center space-x-2 text-emerald-800 mb-2">
                <DollarSign className="w-5 h-5" />
                <span className="font-bold">Estimate</span>
              </div>
              <p className="text-2xl font-bold text-emerald-900">
                ${response.estimate.min.toLocaleString()} - ${response.estimate.max.toLocaleString()}
              </p>
            </div>
            <div className="bg-amber-50 p-6 rounded-2xl border border-amber-100">
              <div className="flex items-center space-x-2 text-amber-800 mb-2">
                <Calendar className="w-5 h-5" />
                <span className="font-bold">Timeline</span>
              </div>
              <p className="text-2xl font-bold text-amber-900">
                {response.estimate.timeline}
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="font-bold text-slate-800 uppercase text-xs tracking-widest">Recommendations</h4>
            <div className="space-y-2">
              {response.recommendations.map((rec, i) => (
                <div key={i} className="flex items-start bg-slate-50 p-3 rounded-xl">
                  <span className="bg-blue-600 text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center mr-3 mt-0.5 shrink-0">{i+1}</span>
                  <p className="text-sm text-slate-700">{rec}</p>
                </div>
              ))}
            </div>
          </div>

          <p className="text-[10px] text-slate-400 text-center italic">
            *This AI-generated estimate is for Luxury Finish & Handyman projects only. Official quotes require an on-site evaluation.
          </p>
        </div>
      )}
    </div>
  );
};

export default ConsultantAI;
