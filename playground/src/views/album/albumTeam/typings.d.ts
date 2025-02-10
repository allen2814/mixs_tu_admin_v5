interface AlbumTeamInfo {
  [x: string]: any;
  album_id: number;
  avatar: string;
  created_at: string;
  intro: string;
  nickname: string;
  updated_at: string;
  user: null | {
    nickname: string;
    user_id: number;
  };
  user_id: number;
  user_product_team_id: number;
}

interface AlbumTeamFormData {
  [x: string]: any;
  avatar: null | string;
  intro: string;
  nickname: string;
  user_id: number;
}

export type { AlbumTeamFormData, AlbumTeamInfo };
