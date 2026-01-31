/** 活动信息 */
interface ActiveQuestionActivityInfo {
  correct_num?: number; // 答对用户数
  created_at?: string;
  end_at?: string;
  id?: number;
  participate_num?: number; // 答题参与用户数
  remark?: null | string;
  start_at?: string;
  status?: number; // 1=未生效-无剧集 2=未开始 3=活动中 4=已结束
  title?: string;
  updated_at?: string;
}

/** 活动表单 */
interface ActiveQuestionActivityFormData {
  activity_time?: [string, string];
  remark?: null | string;
  title?: string;
}

/** 选项项 */
interface ActiveQuestionOptionItem {
  name: string;
  value: 'a' | 'b' | 'c' | 'd';
}

/** 列表返回的剧集信息 */
interface ActiveQuestionAlbumInfo {
  album_id: number;
  album_series_name?: string;
  cover?: string;
  name?: string;
  series_name?: string;
}

/** 答题/题目信息（列表返回） */
interface ActiveQuestionItemInfo {
  album?: ActiveQuestionAlbumInfo;
  album_id?: number;
  album_remark?: string;
  album_title?: string;
  answer?: string;
  answer_end_at?: string;
  answer_start_at?: string;
  created_at?: string;
  id?: number;
  option?: ActiveQuestionOptionItem[];
  question_id?: number;
  show_end_at?: string;
  show_start_at?: string;
  updated_at?: string;
}

/** 新增/编辑答题请求体 */
interface ActiveQuestionAlbumSaveParams {
  album_id: number;
  album_remark: string;
  album_title: string;
  answer: string;
  answer_end_at: string;
  answer_start_at: string;
  option: ActiveQuestionOptionItem[];
  question_id: number;
  show_end_at: string;
  show_start_at: string;
}

/** 表单内使用的字段（用于 UI 编辑） */
interface ActiveQuestionItemFormData {
  album_id?: number;
  album_remark?: string;
  album_title?: string;
  answer?: string;
  answer_time?: [string, string];
  option_a?: string;
  option_b?: string;
  option_c?: string;
  option_d?: string;
  show_time?: [string, string];
}

export type {
  ActiveQuestionActivityFormData,
  ActiveQuestionActivityInfo,
  ActiveQuestionAlbumInfo,
  ActiveQuestionAlbumSaveParams,
  ActiveQuestionItemFormData,
  ActiveQuestionItemInfo,
  ActiveQuestionOptionItem,
};
