import type { BaseListApiParams } from '../typings';

// import type { SystemAttachmentInfo } from '#/views/system/systemAttachment/typings';
import { requestClient } from '../request';

/**
 * 获取平台兑换码列表
 */
export async function getSystemRedeemListApi(params: BaseListApiParams) {
  // return requestClient.get<SystemAttachmentInfo[]>('/system/attachment/index', {
  return requestClient.get('/system/redeem/index', {
    params,
  });
}

/**
 * 删除平台兑换码
 */
export async function deleteSystemRedeemApi(data: { ids: number }) {
  return requestClient.delete('/system/redeem/delete', { data });
}
