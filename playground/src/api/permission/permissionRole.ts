import type { BaseListApiParams } from '../typings';

import type { PermissionRoleInfo } from '#/views/permission/permissionRole/typings';

import { requestClient } from '../request';

export interface PermissionRoleListApiParams extends BaseListApiParams {
  belong?: string;
}

/**
 * 获取权限角色列表
 */
export async function getPermissionRoleListApi(params: BaseListApiParams) {
  return requestClient.get<PermissionRoleInfo[]>('/system/role/index', {
    params,
  });
}

/**
 * 创建权限角色
 */
export async function createPermissionRoleApi(params: PermissionRoleInfo) {
  return requestClient.post<PermissionRoleInfo[]>('/system/role/save', params);
}

/**
 * 更新权限角色
 */
export async function updatePermissionRoleApi(
  params: PermissionRoleInfo,
  id: string,
) {
  return requestClient.put<PermissionRoleInfo[]>(
    `/system/role/update/${id}`,
    params,
  );
}

/**
 * 删除权限角色
 */
export async function deletePermissionRoleApi(params: PermissionRoleInfo) {
  return requestClient.delete<PermissionRoleInfo[]>('/system/role/delete', {
    params,
  });
}

/**
 * 获取角色菜单树列表
 */
export async function getPermissionRoleMenuListApi(
  params: PermissionRoleListApiParams,
) {
  return requestClient.get<any>('/system/menu/tree', {
    params,
  });
}
/**
 * 获取用户角色
 */
export async function getPermissionRoleUserApi(
  id: string,
  params?: { belong?: string },
) {
  return requestClient.get<any>(`/system/role/getMenuByRole/${id}`, {
    params,
  });
}

/**
 * 更新角色菜单权限
 */
export async function updateMenuPermissionApi(
  id: string,
  params: PermissionRoleInfo,
) {
  return requestClient.put<any>(`/system/role/menuPermission/${id}`, params);
}
