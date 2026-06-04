interface ShortVideoInfo {
  album_id?: number;
  content?: string;
  created_at?: string;
  id?: number;
  is_draft?: number;
  is_filter_content: number;
  is_hot: number;
  is_private?: number;
  is_top?: number;
  sort_order: number;
  source?: number;
  status?: number;
  tag_ids?: string;
  tags?: string;
  title: string;
  updated_at?: string;
  user_id: number;
  user_story_id?: number;
  video_url?: string;
}

export type { ShortVideoInfo };
