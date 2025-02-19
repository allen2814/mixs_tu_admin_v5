interface MusicAlbumInfo {
  [x: string]: any;
  created_at: string;
  created_by: number;
  id: number;
  img: string;
  intro: string;
  name: string;
  published_at: string;
  review: number;
  updated_at: string;
}

interface MusicAlbumFormData extends MusicAlbumInfo {
  [x: string]: any;
}

export type { MusicAlbumFormData, MusicAlbumInfo };
