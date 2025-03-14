interface MusicMusicInfo {
  [x: string]: any;
  album: {
    created_at: string;
    created_by: number;
    id: number;
    img: string;
    intro: string;
    name: string;
    published_at: null | string;
    review: number;
    updated_at: string;
  };
  audio_name: string;
  created_at: string;
  created_by: number;
  end_time: number;
  id: number;
  img: string;
  lyric: string;
  malbum_id: number;
  published_at: string;
  review: number;
  seconds: number;
  singers: {
    id: number;
    name: string;
  }[];
  start_time: number;
  status: number;
  updated_at: string;
  url: {
    audio_info_id: number;
    quality: string;
    size_byte: number;
    url: string;
  }[];
}

interface MusicMusicFormData extends MusicMusicInfo {
  id?: number;
}

export type { MusicMusicFormData, MusicMusicInfo };
