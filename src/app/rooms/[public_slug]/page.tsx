// src/app/rooms/[public_slug]/page.tsx
import { notFound } from 'next/navigation';
import { getPropertyBySlug } from '../../../lib/api';
import PropertyCtas from '../../../components/PropertyCtas';
import TrackPropertyView from '../../../components/TrackPropertyView';

interface PageProps {
  params: Promise<{
    public_slug: string;
  }>;
}

// 汎用的なチェックマークSVGアイコン（絵文字の代わりに使う）
const CheckIcon = () => (
  <svg className="w-5 h-5 text-green-600 mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
  </svg>
);

export default async function PropertyDetailPage({ params }: PageProps) {
  const resolvedParams = await params;
  const property = await getPropertyBySlug(resolvedParams.public_slug);

  if (!property) notFound();

  return (
    <div className="bg-white min-h-screen pb-24 md:pb-12 text-gray-900 font-sans">
      <TrackPropertyView
        propertyId={property.id}
        propertySlug={property.public_slug}
        listingId={property.jlos_listing_id}
        area={property.area}
        station={property.station}
        rent={property.rent}
      />

      {/* 疑似ヘッダー (JLOS Rooms ブランドロゴエリア) */}
      <header className="w-full border-b border-gray-200 py-4 px-6 flex items-center justify-between">
        <div className="text-xl font-extrabold tracking-tight text-gray-900">
          JLOS <span className="text-blue-600 font-light">Rooms</span>
        </div>
      </header>

      {/* 1. Image Gallery (Apartments.com 完全再現スタイル) */}
      <div className="w-full max-w-7xl mx-auto flex flex-col md:flex-row h-auto md:h-[450px] bg-gray-100 border-b border-gray-200">
        <div className="w-full md:w-2/3 h-64 md:h-full relative border-r border-white">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={property.public_image_url} alt="Main" className="w-full h-full object-cover" />
          
          {/* 写真枚数ピル */}
          <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-white px-5 py-1.5 rounded-full text-sm font-bold text-gray-800 shadow-md border border-gray-200">
            {property.image_urls.length + 1} Photos
          </div>
        </div>
        <div className="hidden md:flex w-1/3 flex-col">
          {property.image_urls.slice(0, 2).map((img, i) => (
            <div key={i} className={`h-1/2 w-full ${i === 0 ? 'border-b border-white' : ''}`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={img} alt={`Sub ${i}`} className="w-full h-full object-cover" />
            </div>
          ))}
        </div>
      </div>

      <main className="container mx-auto px-4 md:px-8 max-w-5xl mt-6">
        
        {/* パンくずリスト */}
        <div className="text-sm text-blue-600 font-medium mb-3 hover:underline cursor-pointer">
          Home / Tokyo / {property.area} / {property.jlos_listing_name}
        </div>

        {/* 2. Title Section */}
        <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-6">
          <div>
            <h1 className="text-4xl font-bold text-gray-900 tracking-tight mb-1">
              {property.jlos_listing_name}
            </h1>
            <p className="text-lg text-gray-600">
              {property.station} Station ({property.walking_minutes} min walk)
            </p>
          </div>
          <div className="mt-4 md:mt-0 text-left md:text-right">
            <p className="text-sm text-gray-500 uppercase tracking-widest font-bold">Listing ID</p>
            <p className="text-lg font-mono text-gray-800">{property.jlos_listing_id}</p>
          </div>
        </div>

        {/* 3 & 4. Highlight Bar (Apartments.comの価格・部屋情報の枠を再現) */}
        <div className="border border-gray-300 rounded-lg flex flex-col md:flex-row divide-y md:divide-y-0 md:divide-x divide-gray-300 py-4 mb-10 shadow-sm">
          <div className="flex-1 text-center py-2 px-4">
            <p className="text-xs text-gray-500 uppercase tracking-wider font-bold mb-1">Monthly Total</p>
            <p className="text-2xl font-extrabold text-gray-900">{property.display_monthly_total}</p>
          </div>
          <div className="flex-1 text-center py-2 px-4">
            <p className="text-xs text-gray-500 uppercase tracking-wider font-bold mb-1">Availability</p>
            <p className="text-lg font-bold text-gray-900 mt-1.5">
              {property.available_rooms > 0 ? `${property.available_rooms} Rooms` : 'Currently Full'}
            </p>
          </div>
          <div className="flex-1 text-center py-2 px-4">
            <p className="text-xs text-gray-500 uppercase tracking-wider font-bold mb-1">Move-in</p>
            <p className="text-lg font-bold text-gray-900 mt-1.5">{property.move_in_text_en}</p>
          </div>
        </div>

        {/* 上部 CTA */}
        <div className="hidden md:block mb-12 w-full md:w-96">
          <PropertyCtas property={property} />
        </div>

        {/* 詳細情報セクション群 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          
          <div className="md:col-span-2 space-y-12">
            
            {/* 6. Pricing & Breakdown */}
            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-6 border-b border-gray-200 pb-3">Pricing & Breakdown</h2>
              <div className="border border-gray-200 rounded-lg p-6">
                <div className="flex justify-between items-center py-3 border-b border-gray-100">
                  <span className="text-gray-600">Rent</span>
                  <span className="font-bold text-gray-900 text-lg">¥{property.rent.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center py-3 border-b border-gray-100">
                  <span className="text-gray-600">Common fee</span>
                  <span className="font-bold text-gray-900 text-lg">¥{property.common_fee.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center py-3 border-b border-gray-100">
                  <span className="text-gray-600">System fee</span>
                  <span className="font-bold text-gray-900 text-lg">¥{property.system_fee.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center pt-4 mt-2">
                  <span className="font-bold text-gray-900 text-xl">Total Monthly</span>
                  <span className="font-extrabold text-blue-700 text-2xl">{property.display_monthly_total}</span>
                </div>
              </div>
            </section>

            {/* 8. Facilities */}
            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-6 border-b border-gray-200 pb-3">Facilities</h2>
              <ul className="grid grid-cols-2 gap-y-4 gap-x-8">
                {property.facilities.map((facility, index) => (
                  <li key={index} className="flex items-center text-gray-700 text-lg">
                    <CheckIcon />
                    {facility}
                  </li>
                ))}
              </ul>
            </section>

            {/* 9. Selling Points */}
            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-6 border-b border-gray-200 pb-3">Highlights</h2>
              <ul className="space-y-4">
                {property.selling_points.map((point, index) => (
                  <li key={index} className="flex items-start text-gray-700 text-lg">
                    <span className="text-blue-600 mr-3 text-xl leading-none">•</span>
                    {point}
                  </li>
                ))}
              </ul>
            </section>
          </div>

          <div className="space-y-12">
            
            {/* 7. Good For */}
            <section>
              <h2 className="text-xl font-bold text-gray-900 mb-4 border-b border-gray-200 pb-2">Good For</h2>
              <div className="flex flex-col gap-3">
                {property.good_for_tags.map((tag, index) => (
                  <div key={index} className="border border-gray-300 rounded-md px-4 py-3 text-gray-800 font-medium bg-gray-50 text-center">
                    {tag}
                  </div>
                ))}
              </div>
            </section>

          </div>
        </div>

        {/* 10. Please Note (シンプルな罫線スタイル) */}
        <section className="mt-16 pt-8 border-t border-gray-200">
          <h3 className="text-lg font-bold text-gray-900 mb-4 uppercase tracking-wider">Please Note</h3>
          <div className="text-gray-600 text-sm space-y-4 leading-relaxed">
            <ul className="list-disc pl-5 space-y-2">
              {property.caution_points.map((point, index) => (
                <li key={index}>{point}</li>
              ))}
            </ul>
            <p className="font-bold text-gray-800">
              Availability changes quickly. Final confirmation is required before application.<br/>
              The room is not reserved until payment is confirmed.
            </p>
            <p className="text-xs text-gray-400">
              This listing uses a JLOS display name for easier comparison. The official property name and contract details will be shared before payment and contract procedures.
            </p>
          </div>
        </section>

        {/* 下部 CTA */}
        <div className="hidden md:block mt-12 w-96">
          <PropertyCtas property={property} />
        </div>

      </main>

      {/* スマホ用下部固定ボタン */}
      <PropertyCtas property={property} fixedBottom={true} />
    </div>
  );
}