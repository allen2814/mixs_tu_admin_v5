interface AppointmentRankingActivityInfo {
  appointment_end_time: string;
  appointment_start_time: string;
  appointment_user_count?: number; // 预约用户数
  created_at: string;
  id: number;
  image: string;
  remark: string;
  status: string;
  title: string;
  updated_at: string;
}

interface AppointmentRankingActivityFormData {
  appointment_time: [string, string];
  image?: string;
  remark?: string;
  title: string;
}

interface AppointmentRankingSeriesInfo {
  activity_title: string;
  appointment_user_count: number;
  cv_intro: string;
  id: number;
  ranking_id: number;
  series_cover: string;
  series_id: number;
  series_intro: string;
  series_name: string;
  series_status: number;
  sort_order: number;
}

interface AppointmentRankingSeriesFormData {
  cv_intro: string;
  series_id: number;
  series_intro: string;
  sort_order: number;
}

export type {
  AppointmentRankingActivityFormData,
  AppointmentRankingActivityInfo,
  AppointmentRankingSeriesFormData,
  AppointmentRankingSeriesInfo,
};
