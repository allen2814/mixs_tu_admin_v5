import { requestClient } from '../request';

/**
 * 排序
 */
export async function updateSortApi(data: {
  id: number;
  params: Record<string, any>;
  path: string;
}) {
  const { id, params, path } = data;
  return requestClient.put(`${path}/${id}`, params);
}
