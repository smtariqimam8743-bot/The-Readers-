
import React, { useState } from 'react';
import { DIGITAL_LIBRARY } from '../constants';

const Library: React.FC = () => {
  const [search, setSearch] = useState('');

  const filteredBooks = DIGITAL_LIBRARY.filter(b => 
    b.title.toLowerCase().includes(search.toLowerCase()) || 
    b.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="bg-slate-50 min-h-screen">
      <div className="bg-white border-b py-12 px-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h1 className="text-3xl font-extrabold text-slate-900">Digital Library</h1>
            <p className="text-slate-500">Access thousands of books, research papers, and study notes.</p>
          </div>
          <div className="relative w-full md:w-80">
            <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400">
              <i className="fas fa-search"></i>
            </span>
            <input 
              type="text" 
              placeholder="Search books or subjects..." 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-800 outline-none"
            />
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-8">
           {filteredBooks.map(book => (
             <div key={book.id} className="group cursor-pointer">
                <div className="relative aspect-[2/3] overflow-hidden rounded-2xl mb-4 shadow-sm group-hover:shadow-xl transition-all duration-300">
                  <img src={book.cover} alt={book.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <button className="bg-white text-emerald-900 px-4 py-2 rounded-lg font-bold text-sm">Read Online</button>
                  </div>
                </div>
                <p className="text-[10px] font-bold text-emerald-800 uppercase mb-1 tracking-wider">{book.category}</p>
                <h3 className="text-sm font-bold text-slate-900 group-hover:text-emerald-900 truncate">{book.title}</h3>
                <p className="text-xs text-slate-500">{book.author}</p>
             </div>
           ))}
        </div>
      </div>
    </div>
  );
};

export default Library;
