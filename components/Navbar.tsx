import React, { useState, useEffect } from 'react';
import { ShoppingBag, Menu, Search, X } from 'lucide-react';
import { ViewState } from '../types';

interface NavbarProps {
  onNavigate: (view: ViewState) => void;
  onOpenAI: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onNavigate, onOpenAI }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-stanley-green/95 backdrop-blur-md py-3 shadow-lg' : 'bg-transparent py-6'}`}>
      <div className="container mx-auto px-6 flex justify-between items-center text-white">
        
        {/* Logo */}
        <div onClick={() => onNavigate('HOME')} className="cursor-pointer group">
           <h1 className="font-display text-3xl tracking-wider group-hover:text-stanley-accent transition-colors">STANLEY<span className="text-xs align-top ml-1 opacity-70">®</span></h1>
           <span className="text-[10px] tracking-[0.3em] uppercase opacity-80 hidden md:block">Built for Life</span>
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex space-x-8 text-sm font-semibold tracking-widest uppercase items-center">
          <button onClick={() => onNavigate('HOME')} className="hover:text-stanley-accent transition-colors">Shop</button>
          <button onClick={() => onNavigate('HOME')} className="hover:text-stanley-accent transition-colors">Explore</button>
          <button onClick={() => onNavigate('HOME')} className="hover:text-stanley-accent transition-colors">Custom</button>
          <button onClick={onOpenAI} className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full hover:bg-white/20 transition-all border border-white/20">
            <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
            AI Concierge
          </button>
        </div>

        {/* Icons */}
        <div className="flex items-center space-x-6">
          <button className="hover:text-stanley-accent"><Search size={20} /></button>
          <button className="hover:text-stanley-accent relative">
            <ShoppingBag size={20} />
            <span className="absolute -top-2 -right-2 bg-stanley-accent text-stanley-dark text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">0</span>
          </button>
          <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="absolute top-full left-0 w-full bg-stanley-dark text-white p-6 md:hidden shadow-xl border-t border-white/10">
          <div className="flex flex-col space-y-4 font-display text-xl tracking-wide">
            <button onClick={() => {onNavigate('HOME'); setIsMenuOpen(false);}}>Shop</button>
            <button onClick={() => {onNavigate('HOME'); setIsMenuOpen(false);}}>Explore</button>
            <button onClick={() => {onNavigate('PRODUCT'); setIsMenuOpen(false);}}>Best Sellers</button>
            <button onClick={() => {onOpenAI(); setIsMenuOpen(false);}} className="text-stanley-accent">AI Concierge</button>
          </div>
        </div>
      )}
    </nav>
  );
};