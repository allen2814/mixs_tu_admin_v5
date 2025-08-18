import type { BaseListApiParams } from '../typings';

import type {
  CopyrightInfo,
  CopyrightSource,
} from '#/views/copyright/components/typings';

import { requestClient } from '../request';

interface CopyrightListParams extends BaseListApiParams {
  show_type: number | string;
}

/**
 * 获取版权列表
 */
export async function getCopyrightListApi(
  params: CopyrightListParams,
  path: string,
) {
  return requestClient.get<CopyrightInfo[]>(path, { params });
}
/**
 * 编辑版权
 */
export async function updateCopyrightApi(
  params: CopyrightInfo,
  path: string,
  id: number,
) {
  return requestClient.put(`${path}/${id}`, params);
}

/**
 * 创建版权
 */
export async function createCopyrightApi(params: CopyrightInfo, path: string) {
  return requestClient.post(path, params);
}

/**
 * 编辑剧集名称
 */
export async function updateCopyrightAlbumNameApi(
  params: CopyrightInfo,
  type_id: number,
) {
  return requestClient.put(`/copyright/album/name/${type_id}`, params);
}

/**
 * 编辑关联创作者
 */
export async function updateCopyrightAlbumCreatorApi(
  params: CopyrightInfo,
  type_id: number,
) {
  return requestClient.put(`/copyright/album/user/${type_id}`, params);
}

/**
 * 获取版权来源
 */
export function copyrightAlbumSource(params: CopyrightSource) {
  return requestClient.get<any>('/copyright/album/search', { params });
}
