// src/app/apply/page.tsx
import Link from "next/link";
import { getPropertyBySlug } from "../../lib/api";
import ApplyForm from "../../components/ApplyForm";
import type { Metadata } from "next";

/**
 * /apply?property=<public_slug> — in-site application form (housing funnel lane B).
 * The property context is resolved server-side from the slug and auto-inserted, so
 * the applicant never retypes it. Without a valid slug we ask them to pick a room
 * instead of showing an anonymous form (leads must be attributable to a property).
 */

export const metadata: Metadata = {
  title: "Apply for a room",
  robots: "noindex, nofollow",
};

interface Props {
  searchParams: Promise<{ property?: string }>;
}

export default async function ApplyPage({ searchParams }: Props) {
  const { property: slug } = await searchParams;
  const property = slug ? await getPropertyBySlug(slug) : null;

  return (
    <div className="bg-[#f5f6f7] min-h-screen text-gray-900 font-sans">
      <header className="w-full bg-white border-b border-gray-200 py-4 px-6">
        <div className="max-w-3xl mx-auto flex items-center justify-between">
          <Link href="/" className="text-2xl font-extrabold tracking-tighter text-gray-900">
            JLOS<span className="text-blue-600 font-light ml-0.5">Rooms</span>
          </Link>
          {property && (
            <Link href={`/rooms/${property.public_slug}`} className="text-sm font-bold text-blue-600 hover:underline">
              ← Back to room
            </Link>
          )}
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 md:px-6 py-10">
        {!property ? (
          <div className="bg-white border border-gray-200 rounded-2xl p-10 text-center shadow-sm">
            <h1 className="text-2xl font-black text-gray-900 mb-3">Choose a room first</h1>
            <p className="text-gray-600 mb-8">
              The application form is linked to a specific room. Browse our rooms and tap
              “Apply for this room” on the one you like.
            </p>
            <Link
              href="/rooms"
              className="inline-block bg-blue-700 hover:bg-blue-800 text-white font-bold py-3 px-8 rounded-lg transition"
            >
              Browse rooms
            </Link>
          </div>
        ) : (
          <>
            <h1 className="text-3xl md:text-4xl font-black tracking-tight text-gray-900 mb-2">
              Apply for this room
            </h1>
            <p className="text-gray-500 mb-8">
              Takes about 2 minutes. No documents or payment needed at this step.
            </p>

            {/* Property context banner (auto-inserted; the applicant never retypes it) */}
            <div className="bg-white border border-gray-200 rounded-2xl p-5 mb-8 flex gap-4 items-center shadow-sm">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={property.public_image_url}
                alt={property.jlos_listing_name}
                className="w-24 h-20 object-cover rounded-lg border border-gray-100 shrink-0"
              />
              <div className="min-w-0">
                <p className="text-[10px] font-black uppercase tracking-widest text-gray-400">
                  Applying for · ID {property.jlos_listing_id}
                </p>
                <p className="text-lg font-bold text-gray-900 truncate">{property.jlos_listing_name}</p>
                <p className="text-sm text-gray-600">
                  {property.area} · {property.station} Station ·{" "}
                  <span className="font-bold text-blue-700">{property.display_monthly_total}</span>
                </p>
              </div>
            </div>

            <ApplyForm property={property} />
          </>
        )}
      </main>
    </div>
  );
}
