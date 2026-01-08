import type { BaseListApiParams } from '../typings';

import type {
  AppCustomerFormData,
  AppCustomerInfo,
} from '#/views/app/appCustomer/typings';

import { requestClient } from '../request';

/**
 * 获取客服管理列表
 */
export async function getAppCustomerListApi(params: BaseListApiParams) {
  return requestClient.get<AppCustomerInfo[]>('/app/kefu/index', {
    params,
  });
}

/**
 * 创建客服
 */
export async function createAppCustomerApi(params: AppCustomerFormData) {
  return requestClient.post(`/app/kefu/save`, params);
}

/**
 * 编辑客服
 */
export async function updateAppCustomerApi(
  params: AppCustomerFormData,
  id: number,
) {
  return requestClient.put(`/app/kefu/update/${id}`, params);
}

/**
 * 删除客服
 */
export async function deleteAppCustomerApi(data: { ids: number }) {
  return requestClient.delete('/app/kefu/delete', { data });
}
