import type { BaseListApiParams } from '../typings';

import type { AppRuleFormData, AppRuleInfo } from '#/views/app/appRule/typings';

import { requestClient } from '../request';

interface AppRuleListParams extends BaseListApiParams {
  category_id: number;
}

/**
 * 获取规则管理列表
 */
export async function getAppRuleListApi(params: AppRuleListParams) {
  return requestClient.get<AppRuleInfo[]>('/order/recharge/rule/index', {
    params,
  });
}

/**
 * 创建规则
 */
export async function createAppRuleApi(params: AppRuleFormData) {
  return requestClient.post(`/order/recharge/rule/save`, params);
}

/**
 * 编辑规则
 */
export async function updateAppRuleApi(params: AppRuleFormData, ids: number) {
  return requestClient.put(`/order/recharge/rule/update/${ids}`, params);
}

/**
 * 删除规则
 */
export async function deleteAppRuleApi(params: { ids: number }) {
  return requestClient.delete('/order/recharge/rule/delete', { params });
}
