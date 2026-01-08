interface AlbumLimittheaterInfo {
  [x: string]: any;
  album_id: string[];
  album_name: string[];
  albums: Array<{ album_ids: number[]; album_type: number }>;
  content: Array<{ album_ids: number[]; album_type: number }>;
  cv_id: number;
  id: number;
  image_url: string;
  status: number;
}

export type { AlbumLimittheaterInfo };
