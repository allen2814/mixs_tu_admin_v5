import type { AppSensitiveFormData } from '#/views/app/appSensitive/typings';

import { requestClient } from '../request';

/**
 * 获取敏感词管理列表
 */
export async function getAppSensitiveListApi(
  params: undefined | { name?: string },
) {
  return requestClient.get('/app/sensitive/index', {
    params,
  });
}

/**
 * 创建敏感词
 */
export async function createAppSensitiveApi(params: AppSensitiveFormData) {
  return requestClient.post(`/app/sensitive/save`, params);
}

/**
 * 删除敏感词
 */
export async function deleteAppSensitiveApi(params: { ids: number }) {
  return requestClient.delete('/app/sensitive/delete', { params });
}
