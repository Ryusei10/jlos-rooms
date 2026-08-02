// src/components/FilterBar.tsx
"use client";

import { useRouter, useSearchParams } from 'next/navigation';
import { useState } from 'react';
import { trackHousing } from '../lib/analytics';

export default function FilterBar() {
  const router = useRouter();
  const searchParams = useSearchParams();

  // 現在のURLパラメータを初期値にする
  const [area, setArea] = useState(searchParams.get('area') || '');
  const [price, setPrice] = useState(searchParams.get('price') || '');

  const handleSearch = () => {
    const params = new URLSearchParams();
    if (area) params.set('area', area);
    if (price) params.set('price', price);

    trackHousing('room_search', {
      search_area: area || null,
      search_price_max: price ? Number(price) : null,
    });
    router.push(`/rooms?${params.toString()}`);
  };

  return (
    <div className="bg-white border-b border-gray-200 sticky top-[65px] z-40 py-3 px-4 md:px-8">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center gap-4">
        
        {/* エリア検索 */}
        <div className="flex-grow md:flex-initial">
          <input 
            type="text" 
            placeholder="Area or Station" 
            value={area}
            onChange={(e) => setArea(e.target.value)}
            className="w-full md:w-64 border border-gray-300 rounded px-4 py-2 text-sm focus:border-blue-600 outline-none"
          />
        </div>

        {/* 価格フィルター (簡易版) */}
        <select 
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          className="border border-gray-300 rounded px-4 py-2 text-sm text-gray-700 outline-none"
        >
          <option value="">Price: Any</option>
          <option value="50000">Under ¥50,000</option>
          <option value="70000">Under ¥70,000</option>
          <option value="100000">Under ¥100,000</option>
        </select>

        {/* 検索実行ボタン */}
        <button 
          onClick={handleSearch}
          className="bg-gray-900 text-white px-6 py-2 rounded text-sm font-bold hover:bg-blue-700 transition"
        >
          Update
        </button>

        {/* クイックフィルタータグ (JLOS独自) */}
        <div className="hidden lg:flex items-center gap-2 ml-4 border-l pl-4 border-gray-200">
          <span className="text-[10px] font-black uppercase text-gray-400">Quick:</span>
          {["Immediate", "No Guarantor", "Furnished"].map(tag => (
            <button key={tag} className="text-xs font-bold text-gray-500 hover:text-blue-600 border border-gray-200 px-2 py-1 rounded">
              {tag}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}