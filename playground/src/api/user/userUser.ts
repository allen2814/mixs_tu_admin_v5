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
 * 创建注册用户
 */
export async function createUserUserApi(params: UserUserFormData) {
  return requestClient.post('/user/user/save', params);
}

/**
 * 删除注册用户
 */
export async function deleteUserUserApi(params: { ids: number }) {
  return requestClient.delete('/user/user/delete', { params });
}

/**
 * 编辑注册用户
 */
export async function updateUserUserApi(params: UserUserFormData, id: number) {
  return requestClient.put(`/user/user/update/${id}`, { params });
}
