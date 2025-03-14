export interface CommunityTopic {
  album_id: number;
  content: string;
  created_at: string;
  ip: string;
  is_delete: number;
  is_draft: number;
  is_filter_content: number;
  is_hot: number;
  photo: string[];
  social_topic_id: number;
  sort_order: number;
  status: number;
  tags: string;
  title: string;
  type_id: number;
  update_at: string;
  user_id: number;
  user_story_id: number;
}

interface CommunityTopicFormData extends CommunityTopic {
  [x: string]: any;
}

export type { CommunityTopic, CommunityTopicFormData };
