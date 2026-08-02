// src/components/TrackPropertyView.tsx
"use client";

/**
 * Fires `property_view` once per detail-page mount (and captures first-touch UTM
 * from the landing URL). Rendered by the server component detail page; carries
 * only allowlisted, non-PII attributes.
 */

import { useEffect } from "react";
import { captureUtmFromUrl, trackHousing } from "../lib/analytics";

interface Props {
  propertyId: string;
  propertySlug: string;
  listingId: string;
  area: string;
  station: string;
  rent: number;
}

export default function TrackPropertyView({ propertyId, propertySlug, listingId, area, station, rent }: Props) {
  useEffect(() => {
    captureUtmFromUrl();
    trackHousing("property_view", {
      property_id: propertyId,
      property_slug: propertySlug,
      listing_id: listingId,
      area,
      station,
      rent,
    });
    // Fire once per property page load.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [propertySlug]);

  return null;
}
