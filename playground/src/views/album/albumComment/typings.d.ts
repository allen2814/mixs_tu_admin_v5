interface AlbumCommentInfo {
  [x: string]: any;
  album: {
    album_id: number;
    is_commercial: number;
    name: string;
    series_name: string;
  };
  album_id: number;
  album_sound_id: number;
  comment_id: number;
  content: string;
  created_at: string;
  ip: string;
  is_fake: number;
  is_filter_content: number;
  is_recom: number;
  is_recover: number;
  is_top: number;
  original_content: null | string;
  parent_id: number;
  sound_name: string;
  status: number;
  title: string;
  top_id: number;
  updated_at: string;
  user: {
    info: {
      avatar: string;
      egold: string;
      ip: string;
      nickname: string;
      original_nickname: null | string;
      sex: number;
      user_id: number;
    };
    status: number;
    user_id: number;
  };
  user_id: number;
  user_type: number;
}

interface AlbumCommentFormData {
  [x: string]: any;
  album_id: number;
  album_sound_id: number[];
  content: string;
  date: Dayjs;
  date_range: [Dayjs, Dayjs];
  date_type: string;
  is_fake: number;
  user_id: number;
}

interface BatchAlbumCommentFormData {
  [x: string]: any;
  album_id: number;
  album_sound_id: number[];
  content: File | null;
  date_range: [Dayjs, Dayjs];
  is_fake: number;
  nums: number;
}

export type {
  AlbumCommentFormData,
  AlbumCommentInfo,
  BatchAlbumCommentFormData,
};
