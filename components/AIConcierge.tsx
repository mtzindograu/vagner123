import React, { useState } from 'react';
import { X, Sparkles, Send } from 'lucide-react';
import { getProductRecommendation } from '../services/geminiService';

interface AIConciergeProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AIConcierge: React.FC<AIConciergeProps> = ({ isOpen, onClose }) => {
  const [query, setQuery] = useState('');
  const [response, setResponse] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    setLoading(true);
    setResponse(null);
    const result = await getProductRecommendation(query);
    setResponse(result);
    setLoading(false);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center px-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      
      <div className="relative bg-white w-full max-w-lg rounded-2xl overflow-hidden shadow-2xl animate-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="bg-stanley-green text-white p-6 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-white/20 rounded-full">
              <Sparkles className="w-5 h-5 text-stanley-accent" />
            </div>
            <div>
              <h3 className="font-display text-xl tracking-wide">Stanley Concierge</h3>
              <p className="text-xs text-stanley-accent uppercase tracking-wider">Powered by Gemini AI</p>
            </div>
          </div>
          <button onClick={onClose} className="hover:bg-white/10 p-2 rounded-full transition-colors">
            <X size={20} />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 min-h-[300px] flex flex-col">
          
          {!response && !loading && (
             <div className="flex-1 flex flex-col items-center justify-center text-center text-stone-500 space-y-4">
                <p className="text-lg">Olá! Como posso ajudar a encontrar sua Stanley perfeita hoje?</p>
                <div className="flex flex-wrap justify-center gap-2">
                   <button onClick={() => setQuery("Gosto de acampar e tomar café.")} className="text-xs border px-3 py-1 rounded-full hover:bg-stone-50">"Gosto de acampar..."</button>
                   <button onClick={() => setQuery("Preciso de algo para o escritório.")} className="text-xs border px-3 py-1 rounded-full hover:bg-stone-50">"Para o escritório..."</button>
                   <button onClick={() => setQuery("Churrasco com os amigos.")} className="text-xs border px-3 py-1 rounded-full hover:bg-stone-50">"Churrasco fim de semana..."</button>
                </div>
             </div>
          )}

          {loading && (
            <div className="flex-1 flex flex-col items-center justify-center space-y-4">
               <div className="w-8 h-8 border-2 border-stanley-green border-t-transparent rounded-full animate-spin"></div>
               <p className="text-sm font-bold uppercase tracking-widest text-stanley-green">Consultando Especialistas...</p>
            </div>
          )}

          {response && (
            <div className="flex-1 overflow-y-auto mb-4 bg-stone-50 p-4 rounded-xl border border-stone-200">
               <p className="text-stone-800 leading-relaxed font-medium">{response}</p>
            </div>
          )}

          {/* Input */}
          <form onSubmit={handleSubmit} className="relative mt-4">
            <input 
              type="text" 
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Descreva seu estilo de vida..."
              className="w-full bg-stone-100 p-4 pr-12 rounded-xl focus:outline-none focus:ring-2 focus:ring-stanley-green transition-all"
            />
            <button 
              type="submit" 
              disabled={loading || !query.trim()}
              className="absolute right-3 top-1/2 -translate-y-1/2 p-2 bg-stanley-green text-white rounded-lg hover:bg-stanley-dark disabled:opacity-50 transition-colors"
            >
              <Send size={16} />
            </button>
          </form>

        </div>
      </div>
    </div>
  );
};