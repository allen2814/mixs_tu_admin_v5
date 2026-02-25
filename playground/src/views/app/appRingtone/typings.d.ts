interface AppRingtoneCategoryRef {
  [key: string]: any;
  id: number;
  name?: string;
}

interface AppRingtoneInfo {
  audio_url: string;
  author: string;
  category: AppRingtoneCategoryRef | null;
  category_id: number;
  cover_image: string;
  created_at: string;
  description: string;
  duration: number;
  file_format: string;
  file_size: number;
  id: number;
  name: string;
  sort_order: number;
  status: 0 | 1;
  updated_at: string;
}

interface AppRingtoneFormData {
  audio_url: string;
  author: string;
  category_id: number;
  cover_image: string;
  description: string;
  duration: number;
  file_format: string;
  file_size: number;
  name: string;
  sort_order: number;
  status: 0 | 1;
}

export type { AppRingtoneCategoryRef, AppRingtoneFormData, AppRingtoneInfo };
