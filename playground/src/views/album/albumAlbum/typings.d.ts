interface AlbumInfo {
  [key: string]: any;
  album_id: number;
  auto_click: number;
  cron_rule_date: string;
  cron_rule_time: string;
  cv_info: any[];
  info: {
    album_id: number;
    album_sort_id: number;
    alias: null | string;
    author: string;
    cover: string;
    created_at: string;
    end_time: null | string;
    fee_end_time: null | string;
    fee_start_time: null | string;
    id: number;
    intro: string;
    is_commercial: number;
    is_exclusive: number;
    is_new: number;
    is_vip: number;
    name: string;
    org_id: number;
    origin: number;
    sensitivity: number;
    series_name: string;
    series_type: number;
    start_time: null | string;
    status: number;
    tags: null | string[];
    updated_at: string;
  };
  is_delete: number;
  publish_at: null | string;
  review: number;
  series: {
    alias: string;
    child_album_id: number;
    parent_album_id: number;
  };
  sort_order: number;
  spread_status: null | number;
  spread_time: null | string;
  status: number;
  user_id: number;
}

interface AlbumFormInfoData {
  album_sort_id: number; // 剧集分类ID
  alias: string; // 别名
  author: string; // 原著作者
  cron_date: string | undefined; // 全一期更新时间
  cron_rule_date: string | undefined; // 周期
  cron_rule_time: string; // 时间
  intro: string; // 简介
  is_commercial: 0 | 1; // 0: 否, 1: 是
  is_exclusive: 0 | 1; // 0: 否, 1: 是
  is_new: 0 | 1; // 0: 否, 1: 是
  is_vip: 0 | 1; // 0: 否, 1: 是
  name: string; // 剧集名
  origin: 1 | 2; // 1: 原创, 2: 转载
  sensitivity: 1 | 2 | 3; // 1: 清水, 2: 擦边, 3: 严重
  series_type: 1 | 2 | 3 | 4; // 1: 全一季, 2: 全一期, 3: 连续季, 4: 全一季多季
  status: 1 | 2; // 1: 已完结, 2: 连载中
  vip_type: 1 | 2; // 1: VIP, 2: SVIP
}

interface AlbumFormData extends AlbumFormInfoData {
  album: {
    status: number;
  };
  close_time: string; // 停播时间
  date_type: 1 | 2 | 3; // 1: 准确, 2: 模糊, 3: 无
  info: AlbumFormInfoData;
  play_status: 0 | 1; // 0: 否, 1: 是
  play_time: string; // 开播时间
  publish_status: number;
}

interface AlbumSoundInfo {
  album_sound_id: number;
  cover: null | string;
  duration: number;
  full_name: string;
  intro: null | string;
  lrc_url: string;
  name: string;
  type_id: number;
  url: string;
  url_flac: null | string;
  url_mp3_higher: null | string;
  url_mp3_normal: null | string;
}

interface AlbumSound {
  album_id: number;
  album_sound_id: number;
  created_at: string;
  cron: null | string;
  duration: string;
  free_duration: number;
  info: AlbumSoundInfo;
  is_demand: number;
  is_download: number;
  is_free: number;
  publish_at: null | string;
  review: number;
  sort_order: number;
  sound_type: number;
  spread_status: number;
  status: number;
  updated_at: string;
  vip_expiration: null | string;
  vip_type: 1 | 2; // 1: VIP, 2: SVIP;
}

interface AlbumSoundFormData extends AlbumSound {
  album: {
    status: number;
  };
  info: AlbumSoundInfo;
}

interface AlbumTeamBind {
  album_id: number;
  user_product_team_id: number;
}

interface AlbumRoleInfo {
  album_id: number;
  created_at: string;
  role: {
    album_id: number;
    avatar: string;
    created_at: string;
    is_feeding: number;
    name: string;
    role_id: number;
    sort_order: number;
    updated_at: string;
  };
  role_id: number;
  sort_order: number;
}

interface AlbumRoleFormData extends AlbumRoleInfo {
  role?: {
    avatar?: string;
    is_feeding?: number;
    name?: string;
  };
  role_id?: number;
  sort_order: number;
  type: number;
}

interface AlbumAlbumCvFormData {
  actor: string;
  album_id: number;
  cv_id: null | number;
  role_id: number | undefined;
  sort_order: number;
  type_id: number;
}

interface AlbumSpreadSoundInfo {
  album_id: number;
  id: number;
  name: string;
  type: number;
  url: string;
}

interface AlbumCvBatchFormData {
  album_id: number;
  file: File;
}

export type {
  AlbumAlbumCvFormData,
  AlbumCvBatchFormData,
  AlbumFormData,
  AlbumInfo,
  AlbumRoleFormData,
  AlbumRoleInfo,
  AlbumSound,
  AlbumSoundFormData,
  AlbumSoundInfo,
  AlbumSpreadSoundInfo,
  AlbumTeamBind,
};
