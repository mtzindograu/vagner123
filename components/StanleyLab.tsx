import React, { useState, useEffect, useRef } from 'react';
import { Thermometer, ShieldCheck, Wind } from 'lucide-react';

export const StanleyLab: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.3 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="py-24 bg-stone-100 overflow-hidden relative">
      <div className="container mx-auto px-6 relative z-10">
        
        {/* Header */}
        <div className="text-center mb-20">
          <h2 className="text-stanley-green font-bold tracking-[0.2em] uppercase mb-2">Stanley Lab</h2>
          <h3 className="font-display text-5xl md:text-6xl text-stone-900 mb-6">A Ciência do Vácuo</h3>
          <p className="max-w-2xl mx-auto text-stone-600">
            Nossa tecnologia de isolamento a vácuo de parede dupla é o que nos torna lendários. 
            É por isso que seu café fica quente e sua cerveja gela até o último gole.
          </p>
        </div>

        {/* Tech Showcase Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 items-center">
          
          {/* Left Features */}
          <div className={`space-y-12 transition-all duration-1000 transform ${isVisible ? 'translate-x-0 opacity-100' : '-translate-x-20 opacity-0'}`}>
            <div className="text-right md:pr-8 border-r-2 border-stone-300 relative group">
              <div className="absolute -right-[9px] top-0 w-4 h-4 bg-stanley-green rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <Thermometer className="w-10 h-10 text-stanley-green ml-auto mb-4" />
              <h4 className="font-display text-2xl mb-2">Controle Térmico</h4>
              <p className="text-sm text-stone-600">Mantém a temperatura interna independente do clima externo.</p>
            </div>
            <div className="text-right md:pr-8 border-r-2 border-stone-300 relative group">
             <div className="absolute -right-[9px] top-0 w-4 h-4 bg-stanley-green rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <Wind className="w-10 h-10 text-stanley-green ml-auto mb-4" />
              <h4 className="font-display text-2xl mb-2">Vácuo Absoluto</h4>
              <p className="text-sm text-stone-600">Sem ar entre as paredes, sem transferência de calor.</p>
            </div>
          </div>

          {/* Center Product (X-Ray Effect) */}
          <div className="relative h-[500px] flex items-center justify-center">
             {/* Base Bottle */}
             <img 
               src="https://www.stanley1913.com/cdn/shop/files/10-09016-015_Classic_Bottle_1.1QT_Hammertone_Green_front_v1_1_1.jpg?v=1712686885&width=800"
               alt="Stanley Classic Bottle"
               className={`absolute w-auto h-full object-contain transition-all duration-1000 ${isVisible ? 'opacity-30 scale-95 blur-sm' : 'opacity-100 scale-100'}`}
             />
             
             {/* Technical Overlay (Simulated) */}
             <img 
               src="https://www.stanley1913.com/cdn/shop/files/10-09016-015_Classic_Bottle_1.1QT_Hammertone_Green_front_v1_1_1.jpg?v=1712686885&width=800"
               alt="Stanley Technical View"
               className={`absolute w-auto h-full object-contain mix-blend-multiply grayscale contrast-150 transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 scale-105' : 'opacity-0 scale-95'}`}
               style={{ filter: isVisible ? 'grayscale(100%) contrast(1.2) drop-shadow(0 0 20px rgba(31, 78, 61, 0.3))' : 'none'}}
             />

             {/* Animated Lines */}
             {isVisible && (
                <>
                  <div className="absolute top-[20%] left-[20%] w-[30%] h-[1px] bg-stanley-green animate-[grow_1s_ease-out_forwards]"></div>
                  <div className="absolute bottom-[20%] right-[20%] w-[30%] h-[1px] bg-stanley-green animate-[grow_1s_ease-out_forwards]"></div>
                </>
             )}
          </div>

          {/* Right Features */}
          <div className={`space-y-12 transition-all duration-1000 transform ${isVisible ? 'translate-x-0 opacity-100' : 'translate-x-20 opacity-0'}`}>
            <div className="text-left md:pl-8 border-l-2 border-stone-300 relative group">
              <div className="absolute -left-[9px] top-0 w-4 h-4 bg-stanley-green rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <ShieldCheck className="w-10 h-10 text-stanley-green mr-auto mb-4" />
              <h4 className="font-display text-2xl mb-2">Aço 18/8</h4>
              <p className="text-sm text-stone-600">Aço inoxidável de grau alimentício. Não enferruja, livre de BPA.</p>
            </div>
            <div className="text-left md:pl-8 border-l-2 border-stone-300 relative group">
             <div className="absolute -left-[9px] top-0 w-4 h-4 bg-stanley-green rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div className="text-4xl font-display text-stanley-green mb-2">LIFETIME</div>
              <h4 className="font-bold text-sm uppercase tracking-widest mb-2">Warranty</h4>
              <p className="text-sm text-stone-600">Construído para durar a vida toda. Garantia vitalícia.</p>
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
};