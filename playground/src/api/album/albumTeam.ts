import type { BaseListApiParams } from '../typings';

import type { AlbumTeamInfo } from '#/views/album/albumTeam/typings';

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
export async function createAlbumTeamApi(params) {
  return requestClient.post('/album/sort/save', params);
}

/**
 * 删除制作组
 */
export async function deleteAlbumTeamApi(params: { ids: number }) {
  return requestClient.delete('/album/team/delete', { params });
}
