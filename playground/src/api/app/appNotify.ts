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
  return requestClient.get<AppNotifyInfo[]>('/app/message/list', {
    params,
  });
}

/**
 * 创建系统通知
 */
export async function createAppNotifyApi(params: AppNotifyFormData) {
  return requestClient.post(`/behavior/app/message`, params);
}

/**
 * 下架系统通知
 */
export async function putDownAppNotifyApi(ids: number) {
  return requestClient.put(`/app/message/offline/${ids}`);
}

/**
 * 刷新系统通知
 */
export async function refreshAppNotifyApi(ids: number) {
  return requestClient.get(`/app/message/detail/${ids}`);
}

/**
 * 获取系统通知用户数量-条件用户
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
 * 获取系统通知用户数量-用户列表
 */
export async function postAppNotifyUserNumberApi(params: { file: string }) {
  return requestClient.post('/app/message/usersByFile', params);
}

/**
 * 测试发送系统通知
 */
export async function testAppNotifyApi(params: PushAppNotifyParams) {
  return requestClient.post('/behavior/app/message/send', params);
}
