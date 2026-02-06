import type { BaseListApiParams } from '../typings';

import type {
  AliasNameItem,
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
export async function createStoryBookListApi(params: any) {
  return requestClient.post('/novel/story_list_info/save', params);
}

/**
 * 编辑书单（权限码 novel:story_list_info:update）
 */
export async function updateStoryBookListApi(params: any, id: number) {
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

/** 推广词列表参数 */
interface AliasNameListParams extends BaseListApiParams {
  product_id: number;
}

/**
 * 校验推广词是否重复
 */
export async function checkAliasNameApi(params: { alias_name: string }) {
  return requestClient.get<{ repeated?: boolean }>('/novel/alias_name/check', {
    params,
  });
}

/**
 * 推广词列表（书单维度）
 */
export async function getAliasNameListApi(params: AliasNameListParams) {
  return requestClient.get<AliasNameItem[]>('/novel/alias_name/index', {
    params,
  });
}

/**
 * 新增推广词
 */
export async function saveAliasNameApi(params: {
  alias_name: string;
  product_id?: number;
}) {
  return requestClient.post('/novel/alias_name/save', params);
}

/**
 * 编辑推广词
 */
export async function updateAliasNameApi(
  id: number,
  params: { alias_name: string },
) {
  return requestClient.put(`/novel/alias_name/update/${id}`, params);
}

/**
 * 删除推广词
 */
export async function deleteAliasNameApi(data: { ids: number }) {
  return requestClient.delete('/novel/alias_name/delete', { data });
}
