import { requestClient } from '../request';

/**
 * 获取岗位列表
 */
export async function getPermissionPostListApi() {
  return requestClient.get('/system/post/index');
}
