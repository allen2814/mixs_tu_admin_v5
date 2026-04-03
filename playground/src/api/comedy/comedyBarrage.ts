import type { BaseListApiParams } from '../typings';

import type {
  ComedyBarrageInfo,
  CreateComedyBarrageBody,
} from '#/views/comedy/comedyBarrage/typings';

import { requestClient } from '../request';

interface ComedyBarrageListParams extends BaseListApiParams {
  show_user?: boolean;
}

/** 弹幕列表 */
export async function getComedyBarrageListApi(params: ComedyBarrageListParams) {
  return requestClient.get<ComedyBarrageInfo[]>(
    '/behavior/episode/list_barrage',
    {
      params,
    },
  );
}

/** 批量新增弹幕（content_file 为上传后的文件 URL，与广播剧弹幕流程一致） */
export async function createComedyBarrageApi(body: CreateComedyBarrageBody) {
  return requestClient.post('/behavior/episode/create_barrage', body);
}

/** 删除弹幕 */
export async function deleteComedyBarrageApi(data: { ids: string }) {
  return requestClient.delete('/behavior/episode/delete_barrage', { data });
}

/** 内容恢复（Body: id） */
export async function recoverComedyBarrageApi(id: number) {
  return requestClient.put('/behavior/episode/recover_barrage', { id });
}
