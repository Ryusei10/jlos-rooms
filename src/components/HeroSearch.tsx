"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { trackHousing } from '../lib/analytics';

export default function HeroSearch() {
  const [query, setQuery] = useState('');
  const router = useRouter();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    trackHousing('room_search', { search_area: query.trim() });
    // エリア・駅・キーワードとして一覧ページに飛ばす
    router.push(`/rooms?area=${encodeURIComponent(query.trim())}`);
  };

  return (
    <form onSubmit={handleSearch} className="w-full max-w-4xl px-4">
      <div className="bg-white p-2 rounded-xl shadow-2xl flex flex-col md:flex-row gap-2">
        <div className="flex-grow relative">
          <span className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </span>
          <input 
            type="text" 
            placeholder="Search by Area, Station, or Keyword..." 
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full pl-12 pr-6 py-5 text-xl focus:outline-none rounded-lg text-gray-900 placeholder:text-gray-400"
          />
        </div>
        <button 
          type="submit" 
          className="bg-blue-700 hover:bg-blue-800 text-white px-12 py-5 rounded-lg font-black text-xl transition duration-200 shadow-lg active:scale-[0.98]"
        >
          SEARCH
        </button>
      </div>
    </form>
  );
}