
import React, { useState } from 'react';

const Gallery: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('All Events');
  
  // Removed 'Sports Day' as requested
  const categories = ['All Events', 'Annual Function', 'Science Fair', 'Graduation', 'Art Exhibition'];
  
  const items = Array.from({ length: 12 }).map((_, i) => ({
    id: i,
    title: `School Event ${i + 1}`,
    image: `https://picsum.photos/seed/${i + 60}/800/600`,
    category: categories[Math.floor(Math.random() * (categories.length - 1)) + 1]
  }));

  const filteredItems = activeCategory === 'All Events' 
    ? items 
    : items.filter(item => item.category === activeCategory);

  return (
    <div className="bg-white min-h-screen pb-24">
      <div className="max-w-7xl mx-auto px-4 py-16 text-center">
        <h1 className="text-4xl font-extrabold text-slate-900 mb-4">Our Moments</h1>
        <p className="text-slate-600">Capturing the joy of learning and achievement at The Readers.</p>
      </div>

      <div className="max-w-7xl mx-auto px-4 mb-12 flex flex-wrap justify-center gap-4">
        {categories.map(cat => (
          <button 
            key={cat} 
            onClick={() => setActiveCategory(cat)}
            className={`px-6 py-2 rounded-full text-sm font-bold transition-all ${
              cat === activeCategory ? 'bg-emerald-900 text-white shadow-lg shadow-emerald-200' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredItems.map(item => (
          <div key={item.id} className="group relative overflow-hidden rounded-3xl aspect-[4/3] cursor-pointer">
            <img src={item.image} alt={item.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-8 flex flex-col justify-end">
               <span className="text-xs font-bold text-emerald-400 uppercase tracking-widest mb-2">{item.category}</span>
               <h3 className="text-white font-bold text-xl">{item.title}</h3>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Gallery;
