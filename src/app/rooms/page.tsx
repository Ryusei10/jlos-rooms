// src/app/rooms/page.tsx
import { getProperties } from '../../lib/api';
import PropertyCard from '../../components/PropertyCard';
import FilterBar from '../../components/FilterBar';
import { Suspense } from 'react';

// Next.js 15+ の searchParams は Promise になります
interface Props {
  searchParams: Promise<{ area?: string; price?: string }>;
}

export default async function RoomsPage({ searchParams }: Props) {
  const { area, price } = await searchParams;
  const allProperties = await getProperties();

  // 簡易的なフィルタリングロジック
  const filteredProperties = allProperties.filter(p => {
    const matchArea = area ? p.area.toLowerCase().includes(area.toLowerCase()) || p.station.toLowerCase().includes(area.toLowerCase()) : true;
    const matchPrice = price ? p.rent <= parseInt(price) : true;
    return matchArea && matchPrice;
  });

  return (
    <div className="bg-[#f5f6f7] min-h-screen text-gray-900 font-sans">
      
      {/* 共通ヘッダー */}
      <header className="w-full bg-white border-b border-gray-200 py-4 px-6 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="text-2xl font-extrabold tracking-tighter text-gray-900">
            JLOS<span className="text-blue-600 font-light ml-0.5">Rooms</span>
          </div>
        </div>
      </header>

      {/* 検索・フィルターバー (Suspenseで囲むのがNext.jsの推奨) */}
      <Suspense fallback={<div className="h-16 bg-white animate-pulse" />}>
        <FilterBar />
      </Suspense>

      <main className="max-w-7xl mx-auto px-4 md:px-8 py-8">
        
        {/* 結果サマリー */}
        <div className="mb-8">
          <h1 className="text-2xl font-extrabold text-gray-900 tracking-tight">
            {area ? `Apartments in "${area}"` : 'All Available Apartments'}
          </h1>
          <p className="text-sm text-gray-500 font-bold uppercase tracking-widest mt-1">
            {filteredProperties.length} Properties found
          </p>
        </div>
        
        {/* 物件一覧 */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {filteredProperties.length > 0 ? (
            filteredProperties.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))
          ) : (
            <div className="col-span-full py-20 text-center bg-white border border-dashed border-gray-300 rounded-xl">
              <p className="text-gray-500 font-bold">No rooms found matching your criteria.</p>
              <p className="text-sm text-blue-600 mt-2 underline cursor-pointer">Clear all filters</p>
            </div>
          )}
        </div>

        {/* 本格稼働用のnoindex (Phase 1) */}
        <head>
          <meta name="robots" content="noindex" />
        </head>
      </main>
    </div>
  );
}