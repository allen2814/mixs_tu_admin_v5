interface ConsumeInfo {
  egold: number | string;
  id: number;
  name: string;
}

interface UserInfo {
  nickname: string;
  user_id: number;
}
interface AlbumConsumeInfo {
  album_id: null | number;
  album_name: string;
  album_sound_id: number;
  consume: ConsumeInfo;
  created_at: string;
  id: number;
  is_fake: string;
  props_id: number;
  props_name: string;
  reward_num: number;
  role_id: number;
  updated_at: string;
  user: UserInfo;
  user_id: number;
  user_trade_consumption_id: number;
}

interface BatchAlbumConsumeFormData {
  album_id: number;
  album_sound_id: number;
  date_range: [Dayjs, Dayjs];
  num: number;
  props_id: number;
}

interface AlbumConsumePropsInfo {
  id: number;
  name: string;
}

export type {
  AlbumConsumeInfo,
  AlbumConsumePropsInfo,
  BatchAlbumConsumeFormData,
};
