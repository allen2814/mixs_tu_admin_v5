import type { BaseListApiParams } from '../typings';

import type { PermissionUserDept } from '#/views/permission/permissionUser/typings';

import { requestClient } from '../request';

/**
 * 获取部门列表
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
