// src/app/loading.tsx
import Link from 'next/link';

export default function Loading() {
  return (
    <div className="bg-white min-h-screen font-sans">
      {/* Header Skeleton */}
      <header className="w-full border-b border-gray-200 py-4 px-6 sticky top-0 bg-white z-50">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="text-2xl font-black tracking-tighter text-gray-100 italic animate-pulse">
            JLOS<span className="font-light">Rooms</span>
          </div>
          <div className="hidden md:flex space-x-8">
            <div className="w-16 h-3 bg-gray-50 animate-pulse rounded" />
            <div className="w-16 h-3 bg-gray-50 animate-pulse rounded" />
            <div className="w-16 h-3 bg-gray-50 animate-pulse rounded" />
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-12">
        {/* Title/Summary Area Skeleton */}
        <div className="mb-12">
          <div className="w-32 h-3 bg-gray-100 animate-pulse rounded mb-4" />
          <div className="w-2/3 md:w-1/3 h-10 bg-gray-100 animate-pulse rounded-lg" />
        </div>
        
        {/* Grid Skeletons: 実際のPropertyCardの形状に合わせる */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="border border-gray-200 rounded-xl overflow-hidden bg-white shadow-sm">
              {/* Image Area */}
              <div className="w-full h-64 bg-gray-100 animate-pulse" />
              
              {/* Info Area */}
              <div className="p-6 space-y-5">
                <div className="space-y-2">
                  <div className="w-1/3 h-3 bg-gray-100 animate-pulse rounded" />
                  <div className="w-1/2 h-8 bg-gray-100 animate-pulse rounded" />
                </div>
                
                <div className="space-y-3">
                  <div className="w-full h-5 bg-gray-50 animate-pulse rounded" />
                  <div className="w-3/4 h-4 bg-gray-50 animate-pulse rounded" />
                </div>
                
                <div className="pt-4 border-t border-gray-50 flex justify-between items-center">
                  <div className="w-20 h-4 bg-gray-50 animate-pulse rounded" />
                  <div className="w-24 h-4 bg-gray-50 animate-pulse rounded" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}