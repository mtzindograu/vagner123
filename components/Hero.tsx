import React from 'react';
import { ArrowDown } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <section className="relative h-screen w-full overflow-hidden flex items-center justify-center">
      {/* Background (Simulated Video with Image fallback + Parallax) */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-t from-stanley-dark via-stanley-green/40 to-black/30 z-10"></div>
        <img 
          src="https://images.unsplash.com/photo-1526958097901-5e6d742d3371?q=80&w=2669&auto=format&fit=crop" 
          alt="Stanley Lifestyle" 
          className="w-full h-full object-cover object-center scale-105 animate-[pulse_10s_ease-in-out_infinite]"
        />
        {/* Note: In a real deploy, replace img with <video autoPlay loop muted playsInline className="w-full h-full object-cover">...</video> */}
      </div>

      {/* Content */}
      <div className="relative z-20 text-center text-white px-4 max-w-4xl">
        <h2 className="text-sm md:text-base tracking-[0.4em] uppercase mb-4 opacity-90 font-bold text-stanley-accent">Desde 1913</h2>
        <h1 className="font-display text-6xl md:text-8xl mb-6 leading-tight drop-shadow-xl">
          FEITOS PARA <br/> SUA VIDA
        </h1>
        <p className="text-lg md:text-xl font-light max-w-2xl mx-auto mb-10 opacity-90 leading-relaxed">
          A lendária tecnologia térmica que acompanha seus melhores momentos.
          Do escritório ao acampamento.
        </p>
        
        <div className="flex flex-col md:flex-row gap-4 justify-center">
          <button 
            onClick={() => document.getElementById('mood-nav')?.scrollIntoView({ behavior: 'smooth' })}
            className="bg-white text-stanley-dark font-bold uppercase tracking-widest px-8 py-4 hover:bg-stanley-accent transition-colors duration-300"
          >
            Escolha seu Estilo
          </button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 animate-bounce text-white/70">
        <ArrowDown size={32} />
      </div>
    </section>
  );
};