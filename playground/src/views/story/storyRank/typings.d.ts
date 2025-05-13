interface CommonSearchHotInfo {
  [filed: string]: any;
  created_at: string;
  sort_order: number;
  updated_at: string;
}

interface AlbumSearchHotInfo extends CommonSearchHotInfo {
  album: {
    album_id: number;
    cover: string;
    name: string;
    series_name: string;
  };
  album_id: number;
  album_search_hot_id: number;
}

interface AlbumCvSearchHotInfo extends CommonSearchHotInfo {
  cv: {
    avatar: string;
    cv_id: number;
    nickname: string;
  };
  cv_id: number;
  cv_search_hot_id: number;
}

interface AlbumSearchHotTagInfo extends CommonSearchHotInfo {
  id: number;
  name: string;
}

interface AlbumSearchKeywordInfo {
  id: number;
  word: string;
}

type UnifiedSearchHotInfo =
  | AlbumCvSearchHotInfo
  | AlbumSearchHotInfo
  | AlbumSearchHotTagInfo
  | AlbumSearchKeywordInfo;

export type {
  AlbumCvSearchHotInfo,
  AlbumSearchHotInfo,
  AlbumSearchHotTagInfo,
  AlbumSearchKeywordInfo,
  UnifiedSearchHotInfo,
};
