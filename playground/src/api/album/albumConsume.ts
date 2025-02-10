import type { BaseListApiParams } from '../typings';

import type {
  AlbumConsumeInfo,
  AlbumConsumePropsInfo,
  BatchAlbumConsumeFormData,
} from '#/views/album/albumConsume/typings';

import { requestClient } from '../request';

interface AlbumConsumeListParams extends BaseListApiParams {
  show_user: boolean;
}

/**
 * 获取音频投喂列表
 */
export async function getAlbumConsumeListApi(params: AlbumConsumeListParams) {
  return requestClient.get<AlbumConsumeInfo[]>('/order/consume/reward', {
    params,
  });
}

/**
 * 获取音频投喂礼物列表
 */
export async function getAlbumConsumePropsListApi(params: BaseListApiParams) {
  return requestClient.get<AlbumConsumePropsInfo[]>('/order/prop/list', {
    params,
  });
}

/**
 * 批量音频投喂
 */
export async function createBatchAlbumConsumeApi(
  params: BatchAlbumConsumeFormData,
) {
  return requestClient.post('/album/barrage/batch/add', {
    ...params,
    is_fake: 1,
  });
}

/**
 * 删除弹幕
 */
export async function deleteAlbumConsumeApi(params: { id: number }) {
  return requestClient.delete('/album/barrage/delete', { params });
}
