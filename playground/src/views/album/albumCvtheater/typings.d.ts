interface AlbumCvtheaterInfo {
  [x: string]: any;
  album_id: string[];
  album_ids: string;
  album_name: string[];
  cv_id: number;
  cv_name: string;
  end_time: string;
  id: number;
  image_url: string;
  sort: number;
  start_time: string;
  status: number;
}

interface AlbumCvtheaterFormData extends AlbumCvtheaterInfo {
  [x: string]: any;
}

export type { AlbumCvtheaterFormData, AlbumCvtheaterInfo };
