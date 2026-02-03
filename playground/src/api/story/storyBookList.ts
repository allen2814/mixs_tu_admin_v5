import type { BaseListApiParams } from '../typings';

import type {
  StoryBookListInfo,
  StoryBookListNovelItem,
} from '#/views/story/storyBookList/typings';

import { requestClient } from '../request';

/** 书单列表参数 */
interface BookListApiParams extends BaseListApiParams {
  keyword?: string;
}

/** 书单内小说列表参数 */
interface StoryListDataApiParams extends BaseListApiParams {
  story_list_id: number;
}

/**
 * 获取书单列表
 */
export async function getStoryBookListApi(params: BookListApiParams) {
  return requestClient.get<StoryBookListInfo[]>(
    '/novel/story_list_info/index',
    {
      params,
    },
  );
}

/**
 * 新增书单（权限码 novel:story_list_info:save）
 */
export async function createStoryBookListApi(params: {
  remark: string;
  sort_id: number;
  status: number;
  title: string;
  user_id: number;
}) {
  return requestClient.post('/novel/story_list_info/save', params);
}

/**
 * 编辑书单（权限码 novel:story_list_info:update）
 */
export async function updateStoryBookListApi(
  params: {
    remark: string;
    sort_id: number;
    status: number;
    title: string;
    user_id: number;
  },
  id: number,
) {
  return requestClient.put(`/novel/story_list_info/update/${id}`, params);
}

/**
 * 删除书单（权限码 novel:story_list_info:delete）
 */
export async function deleteStoryBookListApi(data: { ids: number }) {
  return requestClient.delete('/novel/story_list_info/delete', { data });
}

/**
 * 获取书单下小说列表
 */
export async function getStoryBookListNovelListApi(
  params: StoryListDataApiParams,
) {
  return requestClient.get<StoryBookListNovelItem[]>(
    '/novel/story_list_data/index',
    { params },
  );
}

/**
 * 书单关联小说（支持多选，story_id 为数组）
 */
export async function createStoryBookListNovelApi(params: {
  story_ids: number[];
  story_list_id: number;
}) {
  return requestClient.post('/novel/story_list_data/save', params);
}

/**
 * 删除书单内小说
 */
export async function deleteStoryBookListNovelApi(data: { ids: number }) {
  return requestClient.delete('/novel/story_list_data/delete', {
    data,
  });
}
