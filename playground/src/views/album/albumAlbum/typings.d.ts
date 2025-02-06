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

export type { AlbumInfo };
