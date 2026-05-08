// src/types/property.ts
export interface Property {
  id: string;
  public_slug: string;
  jlos_listing_id: string;
  jlos_listing_name: string;
  editorial_title?: string;
  editorial_subtitle?: string; // 追加
  
  // Price
  rent: number;
  common_fee: number;
  system_fee: number;
  display_monthly_total: string;

  // Status & Search
  available_rooms: number;
  availability_status: string;
  move_in_text_en: string;
  is_featured?: boolean; // 追加：Homeのおすすめ用
  featured_rank?: number; // 追加：おすすめ順序
  
  // Spec & Tags
  area: string;
  station: string;
  walking_minutes: number;
  facilities: string[];
  good_for_tags: string[];
  search_tags?: string[]; // 追加：検索用タグ
  selling_points: string[];
  caution_points: string[];

  // Media
  public_image_url: string;
  image_urls: string[];
}