// src/components/CtaButton.tsx
"use client";

interface CtaButtonProps {
  propertyId: string;
  listingId: string;
  slug: string;
  fixedBottom?: boolean; // スマホの下部に固定するかのフラグ
}

export default function CtaButton({ propertyId, listingId, slug, fixedBottom = false }: CtaButtonProps) {
  const handleApply = () => {
    const formBaseUrl = process.env.NEXT_PUBLIC_JLOS_FORM_URL || 'https://jlos.jp/apply';
    const params = new URLSearchParams({
      property_id: propertyId,
      listing_id: listingId,
      slug: slug,
      source: 'rooms',
      session_id: `sess_${Date.now()}` 
    });
    window.location.href = `${formBaseUrl}?${params.toString()}`;
  };

  // JLOSブランドカラー（ネイビーブルー系）のボタンスタイル
  const baseClass = "bg-blue-700 hover:bg-blue-800 text-white font-bold py-4 px-6 rounded-lg shadow-md transition duration-200 text-center text-lg w-full flex items-center justify-center";

  // スマホ向け下部固定デザイン
  if (fixedBottom) {
    return (
      <div className="md:hidden fixed bottom-0 left-0 w-full p-4 bg-white border-t border-gray-200 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.1)] z-50">
        <button onClick={handleApply} className={baseClass}>
          Check Availability
        </button>
      </div>
    );
  }

  // 通常デザイン
  return (
    <button onClick={handleApply} className={baseClass}>
      Check Availability
    </button>
  );
}