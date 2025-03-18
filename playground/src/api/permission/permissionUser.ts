import type { BaseListApiParams } from '../typings';

import type { PermissionUserDept } from '#/views/permission/permissionUser/typings';

import { requestClient } from '../request';

/**
 * 获取部门树列表
 */
export async function getPermissionUserDeptListApi(params: BaseListApiParams) {
  return requestClient.get<PermissionUserDept[]>('/system/dept/tree', {
    params,
  });
}

/**
 * 获取部门账号列表
 */
export async function getPermissionUserListApi(params: BaseListApiParams) {
  return requestClient.get<PermissionUserDept[]>('/system/user/index', {
    params,
  });
}

/**
 * 创建账号
 */
export async function createPermissionUserApi(data: any) {
  return requestClient.post('/system/user/save', data);
}

/**
 * 更新账号
 */
export async function updatePermissionUserApi(data: any, id: number) {
  return requestClient.post(`/system/user/update/${id}`, data);
}

/**
 * 删除账号
 */
export async function deletePermissionUserApi(params: any) {
  return requestClient.delete<any[]>('/system/user/delete', {
    params,
  });
}
