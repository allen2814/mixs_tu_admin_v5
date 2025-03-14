import type { BaseListApiParams } from '../typings';

// import type { SystemAttachmentInfo } from '#/views/system/systemAttachment/typings';
import { requestClient } from '../request';

/**
 * 获取平台公告列表
 */
export async function getSystemNotifyListApi(params: BaseListApiParams) {
  // return requestClient.get<SystemAttachmentInfo[]>('/system/attachment/index', {
  return requestClient.get('/system/notify/index', {
    params,
  });
}

/**
 * 删除平台公告
 */
export async function deleteSystemNotifyApi(data: { ids: number }) {
  return requestClient.delete('/system/notify/delete', { data });
}
