import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { MoodNav } from './components/MoodNav';
import { StanleyLab } from './components/StanleyLab';
import { SocialGrid } from './components/SocialGrid';
import { ProductPage } from './components/ProductPage';
import { AIConcierge } from './components/AIConcierge';
import { ViewState } from './types';

function App() {
  const [currentView, setCurrentView] = useState<ViewState>('HOME');
  const [isAIModalOpen, setIsAIModalOpen] = useState(false);

  const navigateTo = (view: ViewState) => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setCurrentView(view);
  };

  return (
    <div className="min-h-screen font-sans bg-stone-50">
      <Navbar onNavigate={navigateTo} onOpenAI={() => setIsAIModalOpen(true)} />
      
      {currentView === 'HOME' ? (
        <main>
          <Hero />
          <MoodNav onNavigate={navigateTo} />
          <StanleyLab />
          <SocialGrid />
          
          {/* Simple Footer */}
          <footer className="bg-stanley-dark text-white py-12 px-6 border-t border-white/10">
            <div className="container mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
               <div>
                  <h4 className="font-display text-2xl mb-4">STANLEY®</h4>
                  <p className="text-xs text-white/60">Built for Life since 1913.</p>
               </div>
               <div>
                 <h5 className="font-bold text-sm uppercase tracking-widest mb-4">Suporte</h5>
                 <ul className="text-sm text-white/70 space-y-2">
                   <li>Garantia Vitalícia</li>
                   <li>Fale Conosco</li>
                   <li>Rastrear Pedido</li>
                 </ul>
               </div>
               <div>
                 <h5 className="font-bold text-sm uppercase tracking-widest mb-4">Sobre</h5>
                 <ul className="text-sm text-white/70 space-y-2">
                   <li>Nossa História</li>
                   <li>Sustentabilidade</li>
                   <li>Carreiras</li>
                 </ul>
               </div>
               <div>
                  <h5 className="font-bold text-sm uppercase tracking-widest mb-4">Newsletter</h5>
                  <div className="flex border-b border-white/30 pb-2">
                    <input type="email" placeholder="Seu e-mail" className="bg-transparent outline-none flex-1 text-sm" />
                    <button className="text-stanley-accent font-bold uppercase text-xs">Assinar</button>
                  </div>
               </div>
            </div>
            <div className="container mx-auto mt-12 pt-8 border-t border-white/10 text-center text-[10px] text-white/40 uppercase tracking-widest">
              © 2024 Stanley Brasil. Todos os direitos reservados. Design Concept.
            </div>
          </footer>
        </main>
      ) : (
        <ProductPage onBack={() => navigateTo('HOME')} />
      )}

      <AIConcierge isOpen={isAIModalOpen} onClose={() => setIsAIModalOpen(false)} />
    </div>
  );
}

export default App;