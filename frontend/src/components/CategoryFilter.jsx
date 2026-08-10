// src/components/CategoryFilter.jsx
import React from 'react';
import { Filter } from 'lucide-react';
import { categories } from '../data/initialData';

export default function CategoryFilter({ selectedCategory, setSelectedCategory }) {
  return (
    <div className="mb-8">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-xl font-extrabold text-gray-900 flex items-center gap-2">
          <Filter className="w-5 h-5 text-blue-600" /> تصفح أقسام مركز أيمن
        </h3>
        {selectedCategory !== 'الكل' && (
          <button onClick={() => setSelectedCategory('الكل')} className="text-sm text-blue-600 font-bold hover:underline">
            عرض الكل
          </button>
        )}
      </div>
      <div className="flex gap-2 overflow-x-auto pb-3 scrollbar-thin scrollbar-thumb-gray-300">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-6 py-3 rounded-2xl text-sm font-bold whitespace-nowrap transition-all shadow-sm ${
              selectedCategory === cat 
                ? 'bg-blue-600 text-white transform scale-105' 
                : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>
    </div>
  );
}