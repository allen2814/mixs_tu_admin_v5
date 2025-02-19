import type { BaseListApiParams } from '../typings';

import type { SystemAttachmentInfo } from '#/views/system/systemAttachment/typings';

import { requestClient } from '../request';

/**
 * 获取附件列表
 */
export async function getSystemAttachmentListApi(params: BaseListApiParams) {
  return requestClient.get<SystemAttachmentInfo[]>('/system/attachment/index', {
    params,
  });
}

/**
 * 删除附件
 */
export async function deleteSystemAttachmentApi(data: { ids: number }) {
  return requestClient.delete('/system/attachment/delete', { data });
}
