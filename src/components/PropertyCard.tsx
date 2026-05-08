// src/components/PropertyCard.tsx
import Link from 'next/link';
import { Property } from '../types/property';

export default function PropertyCard({ property }: { property: Property }) {
  return (
    <Link 
      href={`/rooms/${property.public_slug}`} 
      className="group block border border-gray-200 rounded-lg overflow-hidden bg-white hover:shadow-xl transition-shadow duration-300 flex flex-col h-full"
    >
      {/* メイン画像 ＋ ステータスバッジ */}
      <div className="relative w-full h-48 bg-gray-100 overflow-hidden shrink-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img 
          src={property.public_image_url} 
          alt={property.jlos_listing_name} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
        />
        {/* 空室ステータスをバッジで表示 (絵文字なし) */}
        <div className="absolute top-3 left-3 bg-white/95 px-2.5 py-1 rounded text-[10px] font-bold uppercase tracking-wider text-gray-800 shadow-sm border border-gray-100">
          {property.available_rooms > 0 ? 'Available Now' : 'Waitlist'}
        </div>
      </div>
      
      {/* 物件情報 */}
      <div className="p-5 flex flex-col flex-grow">
        {/* 価格を最優先 */}
        <div className="mb-1">
          <span className="text-xs text-gray-500 uppercase tracking-wider font-bold">Monthly Total</span>
          <p className="text-2xl font-extrabold text-blue-700 leading-none">
            {property.display_monthly_total}
          </p>
        </div>
        
        {/* 物件名 & ID */}
        <div className="mb-4">
          <h2 className="text-lg font-bold text-gray-900 leading-tight line-clamp-1">
            {property.jlos_listing_name}
          </h2>
          <p className="text-[10px] font-mono text-gray-400 mt-0.5">ID: {property.jlos_listing_id}</p>
        </div>
        
        {/* 主要スペック (細いテキスト) */}
        <div className="text-sm text-gray-600 mb-4 space-y-1 border-t border-gray-50 pt-3">
          <p className="flex justify-between">
            <span className="font-medium text-gray-400">Location</span>
            <span className="text-gray-800">{property.station}</span>
          </p>
          <p className="flex justify-between">
            <span className="font-medium text-gray-400">Available</span>
            <span className="text-gray-800">{property.available_rooms} Units</span>
          </p>
        </div>

        {/* Good for タグ (目立ちすぎないスタイル) */}
        <div className="flex flex-wrap gap-1.5 mb-6 mt-auto">
          {property.good_for_tags.slice(0, 2).map((tag, index) => (
            <span key={index} className="bg-gray-50 text-gray-600 text-[10px] px-2 py-0.5 rounded border border-gray-200 font-bold uppercase tracking-tight">
              {tag}
            </span>
          ))}
        </div>
        
        {/* 枠線のみの洗練されたボタン */}
        <div className="w-full text-center text-sm font-bold border border-gray-900 rounded py-2 group-hover:bg-gray-900 group-hover:text-white transition-colors duration-200">
          View Property Details
        </div>
      </div>
    </Link>
  );
}