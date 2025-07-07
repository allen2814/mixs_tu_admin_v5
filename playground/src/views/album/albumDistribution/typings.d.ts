interface AlbumDistributionInfo {
  [key: string]: any;
  album_id: number;
  info: {
    album_id: number;
    cover: string;
    name: string;
  };
  spread_count: number;
  spread_use_count: number;
}

export type { AlbumDistributionInfo };
