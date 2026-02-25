interface AppWallpaperCategoryRef {
  [key: string]: any;
  id: number;
  name?: string;
}

interface AppWallpaperInfo {
  category: AppWallpaperCategoryRef | null;
  category_id: number;
  created_at: string;
  description: string;
  file_format: string;
  id: number;
  image_url: string;
  likes_count: number;
  name: string;
  resolution_height: number;
  resolution_width: number;
  sort_order: number;
  status: 0 | 1;
  thumbnail_url: string;
  updated_at: string;
}

interface AppWallpaperFormData {
  category_id: number;
  description?: string;
  file_format: string;
  image_url: string;
  likes_count: number;
  name: string;
  resolution_height: number;
  resolution_width: number;
  sort_order: number;
  status: 0 | 1;
  thumbnail_url: string;
}

export type { AppWallpaperCategoryRef, AppWallpaperFormData, AppWallpaperInfo };
