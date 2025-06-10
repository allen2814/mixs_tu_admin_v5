import type { BaseListApiParams } from '../typings';

import type { AppRulesInfo } from '#/views/app/appRules/typings';

import { requestClient } from '../request';

interface AppRuleListParams extends BaseListApiParams {
  recharge_type?: number;
}

/**
 * 获取规则配置列表
 */
export async function getAppRulesListApi(params?: AppRuleListParams) {
  return requestClient.get<{ items: any[] }>('/order/rule/index', {
    params,
  });
}

/**
 * 创建规则
 */
export async function createAppRulesApi(params: AppRulesInfo) {
  return requestClient.post(`/order/rule/save`, params);
}

/**
 * 编辑规则
 */
export async function updateAppRulesApi(params: AppRulesInfo, ids: number) {
  return requestClient.put(`/order/rule/update/${ids}`, params);
}
