import type { BaseListApiParams } from '../typings';

// import type { SystemAttachmentInfo } from '#/views/system/systemAttachment/typings';
import { requestClient } from '../request';

/**
 * 获取外部兑换码列表
 */
export async function getSystemCodeListApi(params: BaseListApiParams) {
  // return requestClient.get<SystemAttachmentInfo[]>('/system/attachment/index', {
  return requestClient.get('/system/code/index', {
    params,
  });
}

/**
 * 删除外部兑换码
 */
export async function deleteSystemCodeApi(data: { ids: number }) {
  return requestClient.delete('/system/code/delete', { data });
}
