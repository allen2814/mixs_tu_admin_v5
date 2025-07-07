interface StoryAuthor {
  nickname: string;
  user_story_author_id: number;
}

interface StorySource {
  id: number;
  name: string;
}

interface StoryInfo {
  [key: string]: any;
  ahead: number;
  album_id: number;
  author: StoryAuthor;
  content: string;
  cover_image: string;
  created_at: string;
  end_time: number;
  free_length: string;
  is_hot: number;
  is_vip: number;
  keywords: string | string[];
  recommend_title: string;
  review: number;
  sort_order: number;
  source: StorySource;
  source_id: number;
  spread_status: null | string;
  spread_time: null | string;
  start_time: number;
  status: number;
  summary: string;
  title: string;
  updated_at: string;
  user_id: number;
  user_story_author_id: number;
  user_story_id: number;
  user_story_sort_id: number;
}

interface getStorySourceListParams {
  id: number;
  name: string;
}

export type { getStorySourceListParams, StoryAuthor, StoryInfo, StorySource };
