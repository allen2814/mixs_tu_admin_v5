import type { BaseListApiParams } from '../typings';

import type { UserUserFormData } from '#/views/user/userUser/typings';

import { requestClient } from '../request';

interface UserUserListParams extends BaseListApiParams {
  name: string;
  nickname: string;
  showCoupon: boolean;
  showYp: boolean;
  user_id?: number;
}

/**
 * 获取注册用户列表
 */
export function getUserUserListApi(params: UserUserListParams) {
  return requestClient.get('/user/user/index', { params });
}

/**
 * 获取创作者列表
 */
export function getCreatorListApi(params: UserUserListParams) {
  return requestClient.get('/copyright/creator/index', { params });
}

/**
 * 创建注册用户
 */
export async function createUserUserApi(params: UserUserFormData) {
  return requestClient.post('/user/user/save', params);
}

/**
 * 删除注册用户
 */
export async function deleteUserUserApi(data: { ids: number }) {
  return requestClient.delete('/user/user/delete', { data });
}

/**
 * 编辑注册用户
 */
export async function updateUserUserApi(
  params: UserUserFormData,
  id: number,
  path: string,
) {
  return requestClient.put(`${path}/${id}`, params);
}
