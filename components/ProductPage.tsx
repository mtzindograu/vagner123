import React, { useState } from 'react';
import { ArrowLeft, Check, Snowflake, Flame, Clock, Type, ShoppingCart } from 'lucide-react';
import { ViewState } from '../types';

interface ProductPageProps {
  onBack: () => void;
}

export const ProductPage: React.FC<ProductPageProps> = ({ onBack }) => {
  const [engravingText, setEngravingText] = useState('');
  const [showEngraving, setShowEngraving] = useState(false);
  const [selectedColor, setSelectedColor] = useState('green');

  const colorMap: Record<string, string> = {
    green: 'bg-[#1f4e3d]',
    black: 'bg-black',
    cream: 'bg-[#f5f5dc]',
    navy: 'bg-[#000080]'
  };

  const productImage = "https://www.stanley1913.com/cdn/shop/files/10-09016-015_Classic_Bottle_1.1QT_Hammertone_Green_front_v1_1_1.jpg?v=1712686885&width=1200";

  return (
    <div className="min-h-screen bg-white pt-20">
      <div className="container mx-auto px-6 py-8">
        <button onClick={onBack} className="flex items-center gap-2 text-stone-500 hover:text-stanley-green mb-8 transition-colors uppercase text-xs font-bold tracking-widest">
          <ArrowLeft size={16} /> Voltar para Home
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Product Gallery / Preview */}
          <div className="relative bg-stone-100 rounded-lg p-12 flex items-center justify-center min-h-[500px]">
            <div className="relative w-full max-w-md">
              <img src={productImage} alt="Classic Bottle" className="w-full h-auto drop-shadow-2xl mix-blend-multiply" />
              
              {/* Engraving Overlay */}
              {showEngraving && engravingText && (
                <div 
                  className="absolute top-[45%] left-1/2 -translate-x-1/2 -rotate-90 text-white/90 font-display text-4xl tracking-widest uppercase pointer-events-none"
                  style={{ textShadow: '1px 1px 2px rgba(0,0,0,0.5)' }}
                >
                  {engravingText}
                </div>
              )}
            </div>
            
            {/* Tech Specs Badge */}
            <div className="absolute bottom-8 left-8 flex gap-4">
              <div className="bg-white p-3 rounded-lg shadow-sm flex flex-col items-center">
                <Snowflake size={20} className="text-blue-500 mb-1" />
                <span className="text-xs font-bold">28h</span>
              </div>
              <div className="bg-white p-3 rounded-lg shadow-sm flex flex-col items-center">
                <Flame size={20} className="text-orange-500 mb-1" />
                <span className="text-xs font-bold">20h</span>
              </div>
               <div className="bg-white p-3 rounded-lg shadow-sm flex flex-col items-center">
                <Clock size={20} className="text-purple-500 mb-1" />
                <span className="text-xs font-bold">120h</span>
              </div>
            </div>
          </div>

          {/* Details */}
          <div>
            <div className="mb-2 text-stanley-green font-bold tracking-widest text-xs uppercase">Classic Series</div>
            <h1 className="font-display text-5xl md:text-6xl text-stone-900 mb-4">Garrafa Térmica Classic 1.4L</h1>
            <div className="flex items-center gap-4 mb-8">
              <span className="text-3xl font-bold text-stone-900">R$ 389,00</span>
              <span className="bg-green-100 text-stanley-green text-xs font-bold px-3 py-1 rounded-full uppercase">Em Estoque</span>
            </div>

            <p className="text-stone-600 mb-8 leading-relaxed">
              Feita para durar, esta é a garrafa que começou tudo. Construída como um tanque de guerra, 
              mantém o seu café quente ou sua água gelada por dias. Ideal para camping, obras ou viagens longas.
            </p>

            {/* Color Selection */}
            <div className="mb-8">
              <h3 className="text-sm font-bold uppercase tracking-widest mb-4">Cor: {selectedColor}</h3>
              <div className="flex gap-4">
                {Object.keys(colorMap).map((color) => (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    className={`w-10 h-10 rounded-full ${colorMap[color]} border-2 transition-all ${selectedColor === color ? 'border-stanley-green scale-110' : 'border-transparent'}`}
                  />
                ))}
              </div>
            </div>

            {/* Engraving Toggle */}
            <div className="mb-8 p-6 bg-stone-50 border border-stone-200 rounded-xl">
               <div className="flex justify-between items-center mb-4">
                 <div className="flex items-center gap-2">
                    <Type className="text-stanley-green" />
                    <span className="font-bold text-sm uppercase">Personalização</span>
                 </div>
                 <button 
                  onClick={() => setShowEngraving(!showEngraving)}
                  className={`relative w-12 h-6 rounded-full transition-colors ${showEngraving ? 'bg-stanley-green' : 'bg-stone-300'}`}
                 >
                   <div className={`absolute top-1 left-1 bg-white w-4 h-4 rounded-full transition-transform ${showEngraving ? 'translate-x-6' : ''}`} />
                 </button>
               </div>
               
               {showEngraving && (
                 <div className="animate-in fade-in slide-in-from-top-2 duration-300">
                   <input 
                    type="text" 
                    placeholder="DIGITE SEU NOME"
                    maxLength={12}
                    value={engravingText}
                    onChange={(e) => setEngravingText(e.target.value.toUpperCase())}
                    className="w-full bg-white border border-stone-300 p-3 rounded font-display tracking-widest uppercase focus:outline-none focus:border-stanley-green"
                   />
                   <p className="text-[10px] text-stone-500 mt-2 uppercase tracking-wide text-right">Preview em tempo real na imagem</p>
                 </div>
               )}
            </div>

            {/* Sticky Mobile Add to Cart (Desktop static) */}
            <div className="fixed bottom-0 left-0 w-full p-4 bg-white border-t border-stone-200 md:static md:p-0 md:bg-transparent md:border-none z-50">
               <button className="w-full bg-stanley-green text-white font-bold uppercase tracking-[0.2em] py-5 rounded-none hover:bg-stanley-dark transition-colors flex items-center justify-center gap-3">
                 <ShoppingCart size={20} />
                 Adicionar ao Carrinho
               </button>
            </div>

            {/* Trust Badges */}
            <div className="mt-8 grid grid-cols-2 gap-4 text-[10px] uppercase font-bold tracking-widest text-stone-400">
               <div className="flex items-center gap-2"><Check size={12}/> Garantia Vitalícia</div>
               <div className="flex items-center gap-2"><Check size={12}/> Compra Segura</div>
               <div className="flex items-center gap-2"><Check size={12}/> Envio Imediato</div>
               <div className="flex items-center gap-2"><Check size={12}/> Produto Original</div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};