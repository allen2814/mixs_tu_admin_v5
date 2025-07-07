interface AppActivityInfo {
  album_id: null | number;
  created_at: string;
  end_time: string;
  id: number;
  image: string;
  link_type: number;
  link_url: string;
  position_id: number;
  sort_order: number;
  sound_id: number;
  start_time: string;
  status: number;
  title: string;
  updated_at: string;
}

interface AppActivityFormData extends AppActivityInfo {
  id: number;
}

export type { AppActivityFormData, AppActivityInfo };
