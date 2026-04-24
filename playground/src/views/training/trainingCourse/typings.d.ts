interface TrainingCourseInfo {
  chapter_status: number;
  class_start_time: string;
  cover: string;
  created_at: string;
  created_by: number;
  description: string;
  group_id: number;
  hidden_status: number;
  id: number;
  price: number;
  remark: string;
  sale_price: number;
  sale_type: number;
  status: number;
  title: string;
  updated_at: string;
  updated_by: number;
}
interface TrainingCourseChapterInfo {
  class_start_time: string;
  course_id: number;
  cover: string;
  cover_url: string;
  created_at: string;
  created_by: number;
  description: string;
  duration: number;
  hidden_status: number;
  id: number;
  is_copy: number;
  is_drag: number;
  is_free: number;
  is_free: number;
  is_multiple: number;
  is_record: number;
  is_recorded_broadcast: number;
  is_recorded_broadcast: number;
  sort: number;
  title: string;
  type: number;
  type_id: number;
  type_info: any;
  updated_at: string;
  updated_by: number;
  video_url: string;
}
interface TrainingCourseBatchInfo {
  children?: TrainingCourseChapterInfo[];
  created_at: string;
  cycle: number;
  id: number;
  publish_time: string;
  remark: string;
  title: string;
}
interface TrainingCourseTeacherInfo {
  contact_type: number; // 0=微信号, 1=微信链接, 2=站内客服
  course_id: number;
  id?: number;
  user_id?: number | string; // 站内客服 user_id
  wechat_link: string; // 微信链接
  wechat_number: string; // 微信号
}
export type {
  TrainingCourseBatchInfo,
  TrainingCourseChapterInfo,
  TrainingCourseInfo,
  TrainingCourseTeacherInfo,
};
