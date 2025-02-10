import type { BaseListApiParams } from '../typings';

import type {
  AlbumTeamFormData,
  AlbumTeamInfo,
} from '#/views/album/albumTeam/typings';

import { requestClient } from '../request';

/**
 * 获取制作组列表
 */
export async function getAlbumTeamListApi(params: BaseListApiParams) {
  return requestClient.get<AlbumTeamInfo[]>('/album/team/index', {
    params,
  });
}

/**
 * 创建制作组
 */
export async function createAlbumTeamApi(params: AlbumTeamFormData) {
  return requestClient.post('/album/team/save', params);
}

/**
 * 编辑制作组
 */
export async function updateAlbumTeamApi(
  params: AlbumTeamFormData,
  id: number,
) {
  return requestClient.put(`/album/team/update/${id}`, params);
}

/**
 * 删除制作组
 */
export async function deleteAlbumTeamApi(params: { ids: number }) {
  return requestClient.delete('/album/team/delete', { params });
}
