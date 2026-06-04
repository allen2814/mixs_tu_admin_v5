import type { BaseListApiParams } from '../typings';

import type { ShortVideoTagInfo } from '#/views/community/shortVideoManage/tagManage/typings';

import { requestClient } from '../request';

/**
 * 获取短视频标签列表
 */
export async function getShortVideoTagListApi(params: BaseListApiParams) {
  return requestClient.get<ShortVideoTagInfo[]>(
    '/social/short/video/tag/index',
    {
      params,
    },
  );
}

/**
 * 创建短视频标签
 */
export async function createShortVideoTagApi(params: ShortVideoTagInfo) {
  return requestClient.post('/social/short/video/tag/save', params);
}

/**
 * 编辑短视频标签
 */
export async function updateShortVideoTagApi(
  params: ShortVideoTagInfo,
  id: number,
) {
  return requestClient.put(`/social/short/video/tag/update/${id}`, params);
}

/**
 * 删除短视频标签
 */
export async function deleteShortVideoTagApi(data: { ids: number }) {
  return requestClient.delete('/social/short/video/tag/delete', { data });
}
