import React, { useState } from 'react';
import { Instagram } from 'lucide-react';
import { Review } from '../types';

export const SocialGrid: React.FC = () => {
  const [filter, setFilter] = useState<'ALL' | 'WORK' | 'PARTY' | 'OUTDOOR'>('ALL');

  const posts: Review[] = [
    { id: '1', user: '@marcos_aventura', image: 'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?q=80&w=2070&auto=format&fit=crop', tag: 'OUTDOOR', text: 'Café quente no cume!' },
    { id: '2', user: '@julia.yoga', image: 'https://images.unsplash.com/photo-1518609878373-06d740f60d8b?q=80&w=2070&auto=format&fit=crop', tag: 'WORK', text: 'Hidratação pós treino' },
    { id: '3', user: '@bbq_king', image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=1974&auto=format&fit=crop', tag: 'PARTY', text: 'Cerveja trincando' },
    { id: '4', user: '@tech_guy', image: 'https://images.unsplash.com/photo-1497215728101-856f4ea42174?q=80&w=2070&auto=format&fit=crop', tag: 'WORK', text: 'Setup completo' },
    { id: '5', user: '@camping_couple', image: 'https://images.unsplash.com/photo-1523987355523-c7b5b0dd90a7?q=80&w=2070&auto=format&fit=crop', tag: 'OUTDOOR', text: 'Amanhecer com Stanley' },
    { id: '6', user: '@praia_friends', image: 'https://images.unsplash.com/photo-1563205764-6e118ae36592?q=80&w=2070&auto=format&fit=crop', tag: 'PARTY', text: 'Verão infinito' },
  ];

  const filteredPosts = filter === 'ALL' ? posts : posts.filter(p => p.tag === filter);

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12">
          <div>
            <h2 className="text-stanley-green font-bold tracking-widest uppercase mb-2">Comunidade</h2>
            <h3 className="font-display text-4xl md:text-5xl">#LegiãoStanley</h3>
          </div>
          <div className="flex gap-4 mt-6 md:mt-0 overflow-x-auto pb-2">
            {['ALL', 'WORK', 'PARTY', 'OUTDOOR'].map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f as any)}
                className={`px-6 py-2 rounded-full text-sm font-bold uppercase tracking-wider transition-all whitespace-nowrap ${
                  filter === f 
                  ? 'bg-stanley-green text-white shadow-lg' 
                  : 'bg-stone-100 text-stone-500 hover:bg-stone-200'
                }`}
              >
                {f === 'ALL' ? 'Todos' : `#${f}`}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-2">
          {filteredPosts.map((post) => (
            <div key={post.id} className="group relative aspect-square overflow-hidden bg-gray-200 cursor-pointer">
              <img 
                src={post.image} 
                alt={post.text} 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center p-4 text-center">
                <Instagram className="text-white w-6 h-6 mb-2" />
                <p className="text-white text-xs font-bold mb-1">{post.user}</p>
                <p className="text-white/80 text-[10px] uppercase tracking-wide">#{post.tag}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <a href="#" className="inline-flex items-center gap-2 text-stanley-green font-bold uppercase tracking-widest hover:text-stanley-dark border-b-2 border-stanley-green pb-1">
            <Instagram size={18} />
            Siga @StanleyBrasil
          </a>
        </div>
      </div>
    </section>
  );
};