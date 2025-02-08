import { requestClient } from '../request';

/**
 * 获取注册用户列表
 */
export function getUserUserListApi(params: { search_key: string }) {
  return requestClient.get('/user/user/index', { params });
}
