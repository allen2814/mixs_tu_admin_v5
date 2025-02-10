interface AlbumSurgeInfo {
  album_id: number;
  album_name: string;
  created_at: string;
  id: number;
  sort: number;
  value: number;
}

interface AlbumSurgeFormData extends AlbumSurgeInfo {
  [x: string]: any;
}

export type { AlbumSurgeFormData, AlbumSurgeInfo };
