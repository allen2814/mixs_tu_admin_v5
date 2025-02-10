interface AlbumBarrageInfo {
  [x: string]: any;
  album_name: string;
  album_sound_id: number;
  content: string;
  created_at: string;
  height: number;
  id: number;
  millisecond: number;
  position: number;
  sound_name: string;
  status: number;
  style_id: number;
  type_id: number;
  updated_at: string;
  user_avatar: string;
  user_id: number;
  user_name: string;
  width: number;
}

interface BatchAlbumBarrageFormData {
  album_id: number;
  album_sound_id: number;
  content: File | null; // 假设 content 是文件类型
  nums: number;
  position: [string, string]; // 假设 position 是时间范围字符串数组
}

export type { AlbumBarrageInfo, BatchAlbumBarrageFormData };
