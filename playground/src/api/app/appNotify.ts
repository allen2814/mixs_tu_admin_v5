import type { BaseListApiParams } from '../typings';

import type {
  AppNotifyFormData,
  AppNotifyInfo,
} from '#/views/app/appNotify/typings';

import { requestClient } from '../request';

interface PushAppNotifyParams extends AppNotifyFormData {
  is_test?: boolean;
  uid?: string;
}
/**
 * 获取系统通知列表
 */
export async function getAppNotifyListApi(params: BaseListApiParams) {
  return requestClient.get<AppNotifyInfo[]>('/app/message/index', {
    params,
  });
}

/**
 * 创建系统通知
 */
export async function createAppNotifyApi(params: AppNotifyFormData) {
  return requestClient.post(`/app/message/save`, params);
}

/**
 * 删除系统通知
 */
export async function deleteAppNotifyApi(data: { ids: number }) {
  return requestClient.delete('/app/message/delete', { data });
}

/**
 * 刷新系统通知
 */
export async function refreshAppNotifyApi(ids: number) {
  return requestClient.get(`/app/message/detail/${ids}`);
}

/**
 * 获取系统通知用户数量
 */
export async function getAppNotifyUserNumberApi(params: {
  path: string;
  path_id: number;
  rules: {
    is_read: number;
    is_subscription: number;
  };
}) {
  return requestClient.get('/app/message/users', { params });
}

/**
 * 测试发送系统通知
 */
export async function pushAppNotifyApi(
  data: PushAppNotifyParams,
  is_dev: boolean,
) {
  const params = { ...data, is_dev };
  return requestClient.post('/app/message/push', params);
}
