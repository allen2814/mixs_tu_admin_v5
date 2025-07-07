interface UserUserInfo {
  created_at: string;
  info: {
    avatar: string;
    egold: string;
    golden_turnip: any | null;
    ip: string;
    nickname: string;
    original_nickname: string;
    sex: number;
    user_id: number;
  };
  ip_address: string;
  is_delete: number;
  is_recover: number;
  lable: string;
  lock_end_time: number;
  lock_start_time: number;
  name: string;
  parent_user_id: number;
  status: number;
  story_vip: number;
  svip_days: number;
  updated_at: string;
  user_id: number;
  vip_days: number;
  yp: any | null;
}

interface UserUserFormData extends UserUserInfo {
  [x: string]: any;
}

export type { UserUserFormData, UserUserInfo };
