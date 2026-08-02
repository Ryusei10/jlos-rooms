// src/components/PropertyCtas.tsx
"use client";

/**
 * The two conversion CTAs on a property detail page (2026-08-02 housing funnel spec):
 *
 *   A. "Ask about this room"  — DM lane. Opens a panel with a prefilled message that
 *      carries the property context (name / rent / ID / URL) so the visitor never
 *      retypes it. Copy button always works; a direct DM link appears when
 *      NEXT_PUBLIC_JLOS_DM_URL is configured (wa.me links get the text pre-attached);
 *      email fallback uses NEXT_PUBLIC_CONTACT_EMAIL.
 *   B. "Apply for this room"  — in-site form at /apply?property=<slug>. The form is
 *      the lead store; DM is only an accelerator (leads are never DM-only).
 *
 * Analytics: `room_dm_click` fires per channel (dm_link / mailto / copy). No PII.
 */

import { useState } from "react";
import Link from "next/link";
import type { Property } from "../types/property";
import { trackHousing } from "../lib/analytics";

interface Props {
  property: Property;
  fixedBottom?: boolean;
}

function propertyUrl(slug: string): string {
  if (typeof window === "undefined") return `/rooms/${slug}`;
  return `${window.location.origin}/rooms/${slug}`;
}

function buildAskMessage(p: Property): string {
  return [
    "Hi JLOS, I'm interested in this room.",
    "",
    `Property: ${p.jlos_listing_name}`,
    `Rent: ${p.display_monthly_total}`,
    `Property ID: ${p.jlos_listing_id}`,
    `URL: ${propertyUrl(p.public_slug)}`,
  ].join("\n");
}

const CONTACT_EMAIL = process.env.NEXT_PUBLIC_CONTACT_EMAIL || "growthpath.japan.desk@gmail.com";
const DM_URL = process.env.NEXT_PUBLIC_JLOS_DM_URL || "";

export default function PropertyCtas({ property, fixedBottom = false }: Props) {
  const [askOpen, setAskOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const dmProps = {
    property_id: property.id,
    property_slug: property.public_slug,
    listing_id: property.jlos_listing_id,
    area: property.area,
    rent: property.rent,
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(buildAskMessage(property));
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard blocked — the textarea below stays selectable by hand.
    }
    trackHousing("room_dm_click", { ...dmProps, channel: "copy" });
  };

  const dmHref = (() => {
    if (!DM_URL) return null;
    if (DM_URL.startsWith("https://wa.me/")) {
      const sep = DM_URL.includes("?") ? "&" : "?";
      return `${DM_URL}${sep}text=${encodeURIComponent(buildAskMessage(property))}`;
    }
    return DM_URL;
  })();

  const mailtoHref = () => {
    const subject = `Room inquiry: ${property.jlos_listing_name} (${property.jlos_listing_id})`;
    return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(buildAskMessage(property))}`;
  };

  const applyBtn =
    "bg-blue-700 hover:bg-blue-800 text-white font-bold py-4 px-6 rounded-lg shadow-md transition duration-200 text-center text-lg w-full flex items-center justify-center";
  const askBtn =
    "bg-white hover:bg-gray-50 text-gray-900 border-2 border-gray-900 font-bold py-4 px-6 rounded-lg transition duration-200 text-center text-lg w-full flex items-center justify-center";

  const askPanel = askOpen && (
    <div className="mt-3 border border-gray-200 rounded-lg p-4 bg-gray-50 text-left">
      <p className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-2">
        Your message (property info already filled in)
      </p>
      <textarea
        readOnly
        value={buildAskMessage(property)}
        rows={6}
        className="w-full text-sm border border-gray-300 rounded p-3 bg-white text-gray-800 font-mono"
        onFocus={(e) => e.currentTarget.select()}
      />
      <div className="flex flex-col sm:flex-row gap-2 mt-3">
        <button
          onClick={handleCopy}
          className="flex-1 bg-gray-900 text-white text-sm font-bold py-3 px-4 rounded hover:bg-gray-700 transition"
        >
          {copied ? "Copied!" : "Copy message"}
        </button>
        {dmHref && (
          <a
            href={dmHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackHousing("room_dm_click", { ...dmProps, channel: "dm_link" })}
            className="flex-1 bg-blue-700 text-white text-sm font-bold py-3 px-4 rounded hover:bg-blue-800 transition text-center"
          >
            Open chat
          </a>
        )}
        <a
          href={mailtoHref()}
          onClick={() => trackHousing("room_dm_click", { ...dmProps, channel: "mailto" })}
          className="flex-1 bg-white border border-gray-300 text-gray-800 text-sm font-bold py-3 px-4 rounded hover:bg-gray-100 transition text-center"
        >
          Send by email
        </a>
      </div>
    </div>
  );

  // Mobile: compact fixed bar with both CTAs.
  if (fixedBottom) {
    return (
      <div className="md:hidden fixed bottom-0 left-0 w-full p-3 bg-white border-t border-gray-200 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.1)] z-50">
        <div className="flex gap-2">
          <button
            onClick={() => setAskOpen((v) => !v)}
            className="flex-1 bg-white text-gray-900 border-2 border-gray-900 font-bold py-3 px-3 rounded-lg text-sm"
          >
            Ask about this room
          </button>
          <Link
            href={`/apply?property=${encodeURIComponent(property.public_slug)}`}
            className="flex-1 bg-blue-700 text-white font-bold py-3 px-3 rounded-lg text-sm text-center flex items-center justify-center"
          >
            Apply for this room
          </Link>
        </div>
        {askPanel}
      </div>
    );
  }

  return (
    <div>
      <div className="space-y-3">
        <Link href={`/apply?property=${encodeURIComponent(property.public_slug)}`} className={applyBtn}>
          Apply for this room
        </Link>
        <button onClick={() => setAskOpen((v) => !v)} className={askBtn}>
          Ask about this room
        </button>
      </div>
      {askPanel}
    </div>
  );
}
