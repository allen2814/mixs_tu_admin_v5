import type { BaseListApiParams } from '../typings';

import { requestClient } from '../request';

/**
 * 获取达人推广-达人列表
 */
export async function getDistributionUserListApi(params: BaseListApiParams) {
  return requestClient.get<any>('/distribution/user/index', {
    params,
  });
}

/**
 * 获取达人推广-达人实名信息
 */
export async function getDistributionUserInfoApi(id: string) {
  return requestClient.get<any>(`/distribution/user/authinfo/${id}`);
}

/**
 * 获取达人推广-达人银行卡信息
 */
export async function getDistributionBankInfoApi(id: string) {
  return requestClient.get<any>(`/distribution/user/bankaccount/${id}`);
}

/**
 * 更新达人推广-达人类型
 */
export async function updateDistributionUserTypeApi(
  data: { type: string },
  id: number,
) {
  return requestClient.put<any>(`distribution/user/update/${id}`, data);
}
