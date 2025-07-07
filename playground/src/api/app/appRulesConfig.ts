import type { AppRulesInfo } from '#/views/app/appRules/typings';

import { requestClient } from '../request';

/**
 * 获取规则模板列表
 */
export async function getAppRulesTemplateListApi(params?: any) {
  return requestClient.get<any>('/order/model/index', {
    params,
  });
}

/**
 * 创建规则模板
 */
export async function createAppRulesTemplateApi(params: any) {
  return requestClient.post(`/order/model/save`, params);
}

/**
 * 编辑规则模板
 */
export async function updateAppRulesTemplateApi(
  params: AppRulesInfo,
  ids: number,
) {
  return requestClient.put(`/order/model/update/${ids}`, params);
}

/**
 * 启用模板
 */
export async function putAppRulesTemplateStatusApi(id: number, params: any) {
  return requestClient.put(`/order/model/status/${id}`, params);
}
