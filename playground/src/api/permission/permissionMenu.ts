import { requestClient } from '../request';

/**
 * 获取菜单列表
 */
export async function getPermissionMenuListApi() {
  return requestClient.get('/system/menu/index');
}

/**
 * 创建菜单
 */
export async function createPermissionMenuApi(data: any) {
  return requestClient.post('/system/menu/save', data);
}

/**
 * 更新菜单
 */
export async function updatePermissionMenuApi(data: any, id: number) {
  return requestClient.post(`/system/menu/update/${id}`, data);
}

/**
 * 删除权限角色
 */
export async function deletePermissionMenuApi(params: any) {
  return requestClient.delete<any[]>('/system/menu/delete', {
    params,
  });
}
