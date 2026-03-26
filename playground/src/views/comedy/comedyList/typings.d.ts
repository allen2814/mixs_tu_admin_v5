interface ComedyAnimeRow {
  anime_status?: number;
  anime_type?: number;
  background_id?: number;
  cover?: string;
  cover_color?: string;
  created_at?: string;
  created_by?: number;
  deleted_at?: string;
  desc?: string;
  id: number;
  /** 部分接口为嵌套结构，列表接口多为扁平字段 */
  info?: {
    cover?: string;
    created_at?: string;
    is_vip?: number;
    name?: string;
    series_name?: string;
  };
  name?: string;
  parent_anime_id?: number;
  publish_at?: string;
  publish_time?: string;
  serial_status?: number;
  series_name?: string;
  series_type?: number;
  setting_id?: number;
  source?: number;
  spread_status?: number;
  theme_id?: number;
  updated_at?: string;
  updated_by?: number;
  user_id?: number;
}

/** 选集多清晰度素材（与接口 files 数组项一致） */
interface ComedyEpisodeFileItem {
  duration?: number;
  episode_id?: number;
  file_size?: number;
  file_url?: string;
  id?: number;
  resolution?: string;
}

interface ComedyEpisodeRow {
  anime_id?: number;
  duration?: number;
  file_size?: number;
  /** 多清晰度列表；兼容旧版单个 URL 字符串 */
  files?: ComedyEpisodeFileItem[] | string;
  id: number;
  pay_type?: number;
  publish_time?: string;
  status?: number;
  title?: string;
}

export type { ComedyAnimeRow, ComedyEpisodeFileItem, ComedyEpisodeRow };
