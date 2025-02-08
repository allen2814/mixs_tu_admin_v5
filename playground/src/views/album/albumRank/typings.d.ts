interface AlbumSearchHotInfo {
  [x: string]: any;
  album: {
    album_id: number;
    cover: string;
    name: string;
    series_name: string;
  };
  album_id: number;
  album_search_hot_id: number;
  created_at: string;
  sort_order: number;
  updated_at: string;
}

interface AlbumCvSearchHotInfo {
  created_at: string;
  cv: {
    avatar: string;
    cv_id: number;
    nickname: string;
  };
  cv_id: number;
  cv_search_hot_id: number;
  sort_order: number;
  updated_at: string;
}

interface AlbumSearchHotTagInfo {
  created_at: string;
  id: number;
  name: string;
  sort_order: number;
  updated_at: string;
}

interface AlbumSearchKeywordInfo {
  id: number;
  word: string;
}

export type {
  AlbumCvSearchHotInfo,
  AlbumSearchHotInfo,
  AlbumSearchHotTagInfo,
  AlbumSearchKeywordInfo,
};
