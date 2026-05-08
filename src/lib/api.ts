// src/lib/api.ts
import { Property } from '../types/property';

// モックデータを複数に増やしてポータル感を出す
const MOCK_PROPERTIES: Property[] = [
  {
    id: "uuid-1",
    public_slug: "k211",
    jlos_listing_id: "K211",
    jlos_listing_name: "Tokyo Starter Room",
    editorial_title: "Budget-friendly shared room",
    is_featured: true,
    featured_rank: 1,
    rent: 36500, common_fee: 15000, system_fee: 1500,
    display_monthly_total: "¥53,000 / month all-in",
    available_rooms: 3, availability_status: "available",
    move_in_text_en: "Usually from 4 days after reservation",
    area: "Nakano", station: "Koenji", walking_minutes: 12,
    facilities: ["Private room", "Wi-Fi", "Shared Kitchen"],
    good_for_tags: ["First-time in Japan", "Students"],
    selling_points: ["Fast move-in", "No guarantor required"],
    caution_points: ["Shared facilities", "Photos are for illustrative purposes"],
    public_image_url: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=800&q=80",
    image_urls: ["https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=800&q=80"]
  },
  {
    id: "uuid-2",
    public_slug: "n105",
    jlos_listing_id: "N105",
    jlos_listing_name: "Shinjuku Compact Apartment",
    editorial_title: "Prime location for urban life",
    is_featured: true,
    featured_rank: 2,
    rent: 65000, common_fee: 10000, system_fee: 2000,
    display_monthly_total: "¥77,000 / month all-in",
    available_rooms: 1, availability_status: "available",
    move_in_text_en: "Immediate move-in available",
    area: "Shinjuku", station: "Shinjuku", walking_minutes: 8,
    facilities: ["Private bathroom", "Wi-Fi", "Furnished"],
    good_for_tags: ["Professionals", "Immediate Move-in"],
    selling_points: ["Center of Tokyo", "Fully furnished"],
    caution_points: ["Monthly contract only"],
    public_image_url: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=800&q=80",
    image_urls: []
  }
];

export async function getProperties(): Promise<Property[]> {
  return MOCK_PROPERTIES;
}

export async function getFeaturedProperties(): Promise<Property[]> {
  return MOCK_PROPERTIES
    .filter(p => p.is_featured)
    .sort((a, b) => (a.featured_rank || 99) - (b.featured_rank || 99));
}

export async function getPropertyBySlug(slug: string): Promise<Property | null> {
  return MOCK_PROPERTIES.find(p => p.public_slug === slug) || null;
}