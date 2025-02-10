interface AlbumGroupInfo {
  [x: string]: any;
  cover: string;
  created_at: string;
  intro: string;
  name: string;
  org_id: number;
  updated_at: string;
}

interface AlbumGroupFormData {
  cover: number;
  intro: string;
  name: string;
}

export type { AlbumGroupFormData, AlbumGroupInfo };
