import { requestClient } from '../request';

/**
 * 获取部门列表
 */
export async function getPermissionDeptListApi(params: { id?: number }) {
  return requestClient.get('/system/dept/index', {
    params,
  });
}

/**
 * 创建部门
 */
export async function createPermissionDeptApi(data: any) {
  return requestClient.post('/system/dept/save', data);
}

/**
 * 更新部门
 */
export async function updatePermissionDeptApi(data: any, id: number) {
  return requestClient.put(`/system/dept/update/${id}`, data);
}

/**
 * 删除权限角色
 */
export async function deletePermissionDeptApi(params: any) {
  return requestClient.delete<any[]>('/system/dept/delete', {
    params,
  });
}
