import type { AppRulesInfo } from '#/views/app/appRules/typings';

import { requestClient } from '../request';

/**
 * 获取规则模板列表
 */
export async function getAppRulesTemplateListApi(params?: any) {
  return requestClient.get<AppRulesInfo[]>('/order/model/index', {
    params,
  });
}

/**
 * 创建规则模板
 */
export async function createAppRulesTemplateApi(params: AppRulesInfo) {
  return requestClient.post(`/order/rule/template/save`, params);
}

/**
 * 编辑规则模板
 */
export async function updateAppRulesTemplateApi(
  params: AppRulesInfo,
  ids: number,
) {
  return requestClient.put(`/order/rule/template/update/${ids}`, params);
}
