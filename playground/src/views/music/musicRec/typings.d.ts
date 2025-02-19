import type { MusicMusicInfo } from '#/views/music/musicMusic/typings';

interface MusicRecInfo {
  [x: string]: any;
  category: string;
  created_at: string;
  end_time: string;
  height: number;
  id: number;
  music: MusicMusicInfo;
  music_id: number;
  sort_order: number;
  start_time: string;
  status: number;
  thumb_url: string;
  updated_at: string;
  width: number;
}

interface MusicRecCategory {
  height: number;
  key: string;
  tab: string;
  width: number;
}

interface MusicRecFormData extends MusicRecInfo {
  [x: string]: any;
}

export type { MusicRecCategory, MusicRecFormData, MusicRecInfo };
