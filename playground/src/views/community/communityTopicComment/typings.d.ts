export interface CommunityTopicComent {
  content: string;
  created_at: string;
  id: number;
  ip: string;
  ip_address: string;
  is_filter_content: number;
  is_recover: number;
  is_top: number;
  original_content: null | string;
  parent_id: number;
  social_topic_id: number;
  status: number;
  title: string;
  top_id: number;
  topic_title: string;
  updated_at: string;
  user_id: number;
}

export type { CommunityTopicComent };
