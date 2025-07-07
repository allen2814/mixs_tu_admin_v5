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

interface AlbumAlbumCvInfo {
  [x: string]: any;
  actor: string;
  album_id: number;
  cv_id: null | number;
  id: number;
  role_id: number | undefined;
  sort_order: number;
  type_id: number;
}

interface AlbumCvFormInfoData {
  alias: string;
  avatar: null | string;
  birthday: Dayjs | null;
  blood_type: 'A' | 'AB' | 'B' | 'O';
  duty: string;
  intro: string;
  nickname: string;
  sex: number;
  sound_ray: string;
}

interface AlbumCvFormData extends AlbumCvFormInfoData {
  info: AlbumCvFormInfoData;
  org_id: number;
  user_id: number;
}

export type {
  AlbumAlbumCvInfo,
  AlbumCvFormData,
  AlbumCvFormInfoData,
  AlbumCvInfo,
};
