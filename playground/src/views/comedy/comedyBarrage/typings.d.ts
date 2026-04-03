/** 与 /behavior/episode/list_barrage 列表项一致 */
interface ComedyBarrageInfo {
  [x: string]: any;
  anime_name?: string;
  content: string;
  created_at: string;
  episode_id: number;
  episode_title?: string;
  id: number;
  millisecond?: number;
  original_content?: string;
  position?: number;
  series_alias?: string;
  status?: number;
  style_id?: number;
  type_id?: number;
  updated_at?: string;
  user?: Record<string, any>;
  user_avatar?: string;
  user_id: number;
  user_name?: string;
}

/** 与表单一致：content 为上传后的文件地址（同广播剧 batch 弹幕） */
interface BatchComedyBarrageFormData {
  anime_id: number;
  content: string;
  episode_id: number;
  num: number;
  position: [string, string];
}

interface CreateComedyBarrageBody {
  content_file: string;
  episode_id: number;
  max_position: number;
  num: number;
  position_end: number;
  position_start: number;
}

export type {
  BatchComedyBarrageFormData,
  ComedyBarrageInfo,
  CreateComedyBarrageBody,
};
