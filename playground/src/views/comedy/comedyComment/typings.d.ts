interface ComedyCommentInfo {
  [x: string]: any;
  anime_name?: string;
  comment_id: number;
  content: string;
  created_at: string;
  episode_id?: number;
  episode_title?: string;
  id?: number;
  ip?: string;
  is_fake?: number;
  is_filter_content: number;
  is_recom: number;
  is_recover?: number;
  is_top: number;
  original_content?: null | string;
  parent_id?: number;
  series_alias?: string;
  sound_name?: string;
  status?: number;
  title?: string;
  top_id?: number;
  type_id?: number;
  updated_at?: string;
  user?: {
    info?: {
      avatar?: string;
      egold?: string;
      ip?: string;
      nickname?: string;
      original_nickname?: null | string;
      sex?: number;
      user_id?: number;
    };
    status?: number;
    user_id?: number;
  };
  user_avatar?: string;
  user_id: number;
  user_name?: string;
  user_type?: number;
}

interface ComedyCommentFormData {
  [x: string]: any;
  anime_id: number;
  content: string;
  date: Dayjs;
  date_range: [Dayjs, Dayjs];
  date_type: string;
  episode_id: number;
  title: string;
  user_id: number;
}

interface BatchComedyCommentFormData {
  [x: string]: any;
  anime_id: number;
  content: string;
  date_range: [Dayjs, Dayjs];
  episode_id: number;
  nums: number;
  title?: string;
}

export type {
  BatchComedyCommentFormData,
  ComedyCommentFormData,
  ComedyCommentInfo,
};
