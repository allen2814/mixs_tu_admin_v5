interface AlbumCvInfo {
  [x: string]: any;
  created_at: string;
  cv_id: number;
  info: {
    alias: string;
    avatar: string;
    birthday: null | string;
    blood_type: null | string;
    created_at: string;
    cv_id: number;
    duty: string;
    intro: string;
    nickname: string;
    sex: number;
    sort_order: number;
    sound_ray: null | string;
    updated_at: string;
  };
  is_delete: number;
  is_rec: number;
  org: {
    name: string;
    org_id: number;
  };
  org_id: number;
  sort_order: number;
  status: number;
  updated_at: string;
  user: {
    info: {
      avatar: string;
      egold: string;
      ip: string;
      nickname: string;
      original_nickname: string;
      sex: number;
      user_id: number;
    };
    name: string;
    user_id: number;
  };
  user_id: number;
}

export type { AlbumCvInfo };
