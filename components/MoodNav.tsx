import React from 'react';
import { Coffee, Droplets, Beer, Tent } from 'lucide-react';
import { ViewState } from '../types';

interface MoodNavProps {
  onNavigate: (view: ViewState) => void;
}

export const MoodNav: React.FC<MoodNavProps> = ({ onNavigate }) => {
  const moods = [
    {
      id: 'corp',
      title: 'Corporativo',
      subtitle: 'Para o Trabalho',
      icon: <Coffee className="w-8 h-8 mb-4" />,
      image: 'https://images.unsplash.com/photo-1497215728101-856f4ea42174?q=80&w=2070&auto=format&fit=crop', // Office
      color: 'hover:border-slate-400',
      btnText: 'Ver Linha Café'
    },
    {
      id: 'wellness',
      title: 'Lifestyle',
      subtitle: 'Para o Dia a Dia',
      icon: <Droplets className="w-8 h-8 mb-4" />,
      image: 'https://images.unsplash.com/photo-1544367563-12123d8965cd?q=80&w=2070&auto=format&fit=crop', // Yoga/Gym
      color: 'hover:border-pink-200',
      btnText: 'Ver Quenchers'
    },
    {
      id: 'social',
      title: 'Social',
      subtitle: 'Para Celebrar',
      icon: <Beer className="w-8 h-8 mb-4" />,
      image: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?q=80&w=2832&auto=format&fit=crop', // Friends/Party
      color: 'hover:border-orange-400',
      btnText: 'Ver Linha Bar'
    },
    {
      id: 'outdoor',
      title: 'Outdoor',
      subtitle: 'Para Explorar',
      icon: <Tent className="w-8 h-8 mb-4" />,
      image: 'https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?q=80&w=2070&auto=format&fit=crop', // Camping
      color: 'hover:border-green-600',
      btnText: 'Ver Outdoor & Mate'
    }
  ];

  return (
    <section id="mood-nav" className="w-full bg-stone-900">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 h-auto lg:h-[80vh]">
        {moods.map((mood) => (
          <div 
            key={mood.id} 
            className={`group relative h-[50vh] lg:h-full overflow-hidden border-r border-white/10 last:border-r-0 cursor-pointer ${mood.color}`}
            onClick={() => onNavigate('PRODUCT')}
          >
            {/* Background Image */}
            <div 
              className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110 opacity-60 group-hover:opacity-100"
              style={{ backgroundImage: `url(${mood.image})` }}
            />
            
            {/* Overlay Gradient */}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/50 to-black/90 group-hover:via-black/20 group-hover:to-black/80 transition-all duration-500" />

            {/* Content */}
            <div className="absolute bottom-0 left-0 w-full p-8 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
              <div className="text-white mb-2 transform group-hover:-translate-y-4 transition-transform duration-500">
                <span className="text-stanley-accent">{mood.icon}</span>
                <p className="text-xs font-bold uppercase tracking-widest text-white/70 mb-1">{mood.subtitle}</p>
                <h3 className="font-display text-4xl uppercase">{mood.title}</h3>
              </div>
              
              <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                 <button className="text-sm font-bold uppercase tracking-widest border-b-2 border-stanley-accent pb-1 text-white hover:text-stanley-accent">
                   {mood.btnText}
                 </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};