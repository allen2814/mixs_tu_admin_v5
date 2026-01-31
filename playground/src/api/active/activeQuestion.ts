import type { BaseListApiParams } from '../typings';

import type {
  ActiveQuestionActivityFormData,
  ActiveQuestionActivityInfo,
  ActiveQuestionAlbumSaveParams,
  ActiveQuestionItemInfo,
} from '#/views/active/activeQuestion/typings';

import { requestClient } from '../request';

/**
 * 获取活动答题活动列表
 */
export async function getActiveQuestionListApi(
  params: BaseListApiParams & {
    activity_time?: [string, string];
    status?: number | string;
    title?: string;
  },
) {
  return requestClient.get<ActiveQuestionActivityInfo[]>(
    '/activity/question/index',
    {
      params,
    },
  );
}

/**
 * 创建活动答题活动
 */
export async function createActiveQuestionActivityApi(
  params: ActiveQuestionActivityFormData,
) {
  return requestClient.post(`/activity/question/save`, params);
}

/**
 * 编辑活动答题活动
 */
export async function updateActiveQuestionActivityApi(
  params: ActiveQuestionActivityFormData,
  id: number,
) {
  return requestClient.put(`/activity/question/update/${id}`, params);
}

/**
 * 删除活动答题活动
 */
export async function deleteActiveQuestionActivityApi(data: { ids: number }) {
  return requestClient.delete('/activity/question/delete', { data });
}

/**
 * 答题管理列表
 */
export async function getActiveQuestionAlbumListApi(
  params: BaseListApiParams & { question_id: number },
) {
  return requestClient.get<ActiveQuestionItemInfo[]>(
    '/activity/question/album/index',
    {
      params,
    },
  );
}

/**
 * 新增答题
 */
export async function createActiveQuestionAlbumApi(
  params: ActiveQuestionAlbumSaveParams,
) {
  return requestClient.post('/activity/question/album/save', params);
}

/**
 * 编辑答题
 */
export async function updateActiveQuestionAlbumApi(
  id: number,
  params: Omit<ActiveQuestionAlbumSaveParams, 'question_id'>,
) {
  return requestClient.put(`/activity/question/album/update/${id}`, params);
}

/**
 * 删除答题
 */
export async function deleteActiveQuestionAlbumApi(data: { ids: number }) {
  return requestClient.delete('/activity/question/album/delete', { data });
}
