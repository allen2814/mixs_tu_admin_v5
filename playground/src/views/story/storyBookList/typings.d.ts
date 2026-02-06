/** 书单分类 */
interface StoryBookListSort {
  id: number;
  name: string;
}

/** 书单作者 */
interface StoryBookListUser {
  avatar: string;
  nickname: string;
  user_id: number;
}

/** 书单项 */
interface StoryBookListInfo {
  [x: string]: any;
  created_at: string;
  created_by: number;
  id: number;
  remark: string;
  sort?: StoryBookListSort;
  sort_id: number;
  status: number;
  story_collect: number;
  story_count: number;
  title: string;
  updated_at: string;
  updated_by: number;
  user?: StoryBookListUser;
  user_id: number;
}

/** 书单内小说项（小说管理列表） */
interface StoryBookListNovelItem {
  [x: string]: any;
  cover_image: string;
  id: number;
  recommend_title: string;
  story_id: number;
  story_name: string;
  summary: string;
}

/** 推广词项 */
interface AliasNameItem {
  [x: string]: any;
  alias_name: string;
  id: number;
  product_id: number;
}

export type { AliasNameItem, StoryBookListInfo, StoryBookListNovelItem };
