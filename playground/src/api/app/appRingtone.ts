import type { BaseListApiParams } from '../typings';

import type {
  AppRingtoneFormData,
  AppRingtoneInfo,
} from '#/views/app/appRingtone/typings';

import { requestClient } from '../request';

/**
 * 铃声列表
 */
export async function getAppRingtoneListApi(params?: BaseListApiParams) {
  return requestClient.get<AppRingtoneInfo[]>('/app/ringtone/index', {
    params,
  });
}

/**
 * 新增铃声
 */
export async function createAppRingtoneApi(params: AppRingtoneFormData) {
  return requestClient.post('/app/ringtone/save', params);
}

/**
 * 更新铃声
 */
export async function updateAppRingtoneApi(
  params: AppRingtoneFormData,
  id: number,
) {
  return requestClient.put(`/app/ringtone/update/${id}`, params);
}

/**
 * 删除铃声
 */
export async function deleteAppRingtoneApi(data: { ids: number }) {
  return requestClient.delete('/app/ringtone/delete', { data });
}
