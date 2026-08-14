import React from 'react';
import { Plus } from 'lucide-react';

export default function ProductCard({ product, addToCart }) {
  return (
    <div className="bg-white rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col group">
      <div className="relative h-48 bg-gray-100 overflow-hidden">
        <img 
          src={product.imageUrl || 'https://via.placeholder.com/150'} 
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <span className="absolute top-3 right-3 bg-blue-600 text-white text-xs font-black px-3 py-1 rounded-full shadow">
          {product.category}
        </span>
      </div>

      <div className="p-5 flex-grow flex flex-col justify-between">
        <div>
          <h5 className="font-extrabold text-gray-900 text-base mb-1 line-clamp-1">{product.name}</h5>
          <p className="text-xs text-gray-500 line-clamp-2 min-h-[2rem] mb-4">
            {product.description || 'جودة ممتازة لتلبية كافة احتياجات عائلتك اليومية.'}
          </p>
        </div>
        
        <div className="flex items-center justify-between pt-3 border-t border-gray-100">
          <div>
            <span className="text-xs text-gray-400 block font-semibold">السعر</span>
            <span className="text-lg font-black text-indigo-950">
              {product.price ? product.price.toLocaleString() : 0} <span className="text-xs text-blue-600">ل.س</span>
            </span>
          </div>
          <button
            onClick={() => addToCart(product)}
            className="bg-blue-600 hover:bg-blue-700 text-white p-3 rounded-2xl transition-all shadow-md"
            title="إضافة للسلة"
          >
            <Plus className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}