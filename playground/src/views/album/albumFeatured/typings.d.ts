interface AlbumFeaturedSize {
  height: string;
  width: string;
}

interface AlbumFeaturedTreeNode {
  children?: AlbumFeaturedTreeNode[];
  id: number;
  name: string;
  parent_id: number;
  sign: string;
  size: AlbumFeaturedSize;
  sort_order: number;
  type: number;
}

interface AlbumFeaturedTreeRootInfo {
  children: AlbumFeaturedTreeNode[];
  id: number;
  name: string;
  parent_id: number;
  sign: string;
  size: AlbumFeaturedSize;
  sort_order: number;
  type: number;
  type?: number;
}

interface AlbumFeaturedItem {
  album_id: number;
  album_name: null | string;
  category_id: number;
  category_name: string;
  course_id?: number;
  created_at: string;
  description: null | string;
  end_time: string;
  height: number;
  id: number;
  music_id?: number;
  sort_order: number;
  sound_id: number;
  sound_name: string;
  start_time: string;
  status: number;
  story_id?: number;
  thumb_url: string;
  type: number;
  updated_at: string;
  width: number;
}

export type {
  AlbumFeaturedItem,
  AlbumFeaturedSize,
  AlbumFeaturedTreeNode,
  AlbumFeaturedTreeRootInfo,
};
