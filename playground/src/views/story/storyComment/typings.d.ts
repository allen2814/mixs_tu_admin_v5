interface StoryUserInfo {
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
}

interface StoryCommentInfo {
  [x: string]: any;
  content: string;
  created_at: string;
  ip: string;
  is_delete: number;
  is_fake: number;
  is_filter_content: number;
  is_recom: number;
  is_top: number;
  parent_id: number;
  status: number;
  story: {
    author: null | string;
    ser_story_id: number;
    title: string;
  };
  title: string;
  top_id: number;
  updated_at: string;
  user: StoryUserInfo;
  user_id: number;
  user_story_comment_id: number;
  user_story_id: number;
}

export type { StoryCommentInfo, StoryUserInfo };
