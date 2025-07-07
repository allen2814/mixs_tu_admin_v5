import type { BaseListApiParams } from '../typings';

import type { PermissionMenuInfo } from '#/views/permission/permissionMenu/typings';

import { requestClient } from '../request';

interface GetPermissionMenuListApiParams extends BaseListApiParams {
  belong: number | string;
}

/**
 * 获取菜单列表
 */
export async function getPermissionMenuListApi(
  params?: GetPermissionMenuListApiParams,
) {
  return requestClient.get('/system/menu/index', {
    params,
  });
}

/**
 * 创建菜单
 */
export async function createPermissionMenuApi(data: PermissionMenuInfo) {
  return requestClient.post('/system/menu/save', data);
}

/**
 * 更新菜单
 */
export async function updatePermissionMenuApi(
  data: PermissionMenuInfo,
  id: number,
) {
  return requestClient.put(`/system/menu/update/${id}`, data);
}

/**
 * 删除权限角色
 */
export async function deletePermissionMenuApi(params: { ids: number }) {
  return requestClient.delete<any[]>('/system/menu/delete', {
    params,
  });
}
