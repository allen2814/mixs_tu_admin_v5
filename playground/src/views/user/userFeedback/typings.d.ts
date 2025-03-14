interface UserFeedbackInfo {
  contact: string;
  content: string;
  created_at: string;
  img_url: string;
  name: string;
  nickname: string;
  parent_id: number;
  reply: null | string;
  system_user_feedback_id: number;
  updated_at: string;
  user_id: number;
}

interface UserFeedbackFormData extends UserFeedbackInfo {
  [x: string]: any;
}

export type { UserFeedbackFormData, UserFeedbackInfo };
