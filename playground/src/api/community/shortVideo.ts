import type { BaseListApiParams } from '../typings';

import type { ShortVideoInfo } from '#/views/community/shortVideoManage/shortVideoList/typings';

import { requestClient } from '../request';

/**
 * 获取短视频列表
 */
export async function getShortVideoListApi(params: BaseListApiParams) {
  return requestClient.get<ShortVideoInfo[]>('/social/short/video/index', {
    params,
  });
}

/**
 * 创建短视频
 */
export async function createShortVideoApi(params: ShortVideoInfo) {
  return requestClient.post('/social/short/video/save', params);
}

/**
 * 编辑短视频
 */
export async function updateShortVideoApi(params: ShortVideoInfo, id: number) {
  return requestClient.put(`/social/short/video/update/${id}`, params);
}

/**
 * 删除短视频
 */
export async function deleteShortVideoApi(data: { ids: number }) {
  return requestClient.delete('/social/short/video/delete', { data });
}

/**
 * 修改短视频审核状态
 */
export async function changeShortVideoStatusApi(
  params: { status: number },
  id: number,
) {
  return requestClient.put(`/social/short/video/change/status/${id}`, params);
}
