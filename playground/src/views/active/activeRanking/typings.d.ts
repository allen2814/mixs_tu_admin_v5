interface AppointmentRankingActivityInfo {
  created_at?: string;
  id?: number;
  image?: string;
  remark?: null | string; // 备注
  schedule_end?: string; // 结束时间
  schedule_num?: string; // 预约用户数
  schedule_start?: string; // 开始时间
  status?: number; // 状态:1=未生效,2=未开始,3=预约中,4=已结算
  title?: string;
  updated_at?: string;
}

interface AppointmentRankingActivityFormData {
  image?: string;
  remark?: null | string;
  schedule_time?: [string, string]; // 时间范围
  title?: string;
}

interface AppointmentRankingSeriesInfo {
  album_desc?: string; // 剧集描述
  album_id?: number; // 剧集ID
  created_at?: string;
  cv_desc?: string; // CV描述
  id?: number;
  schedule_num?: number; // 预约用户数
  schedule_ranking_id?: number; // 预约打榜活动ID
  sort?: number; // 排序值
  updated_at?: string;
}

interface AppointmentRankingSeriesFormData {
  album_desc?: string; // 剧集描述
  album_id?: number; // 剧集ID
  cv_desc?: string; // CV描述
  schedule_ranking_id?: number; // 预约打榜活动ID
  sort?: number; // 排序值
}

export type {
  AppointmentRankingActivityFormData,
  AppointmentRankingActivityInfo,
  AppointmentRankingSeriesFormData,
  AppointmentRankingSeriesInfo,
};
