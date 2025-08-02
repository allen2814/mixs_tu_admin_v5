import type { BaseListApiParams } from '../typings';

import type { TrainingGroupInfo } from '#/views/training/trainingGroup/typings';

import { requestClient } from '../request';

/**
 * 获取训练分组列表
 */
export async function getTrainingGroupListApi(params: BaseListApiParams) {
  return requestClient.get<{ items: TrainingGroupInfo }[]>(
    '/course/group/index',
    {
      params,
    },
  );
}

/**
 * 创建分组
 */
export async function createTrainingGroupApi(params: TrainingGroupInfo) {
  return requestClient.post('/course/group/save', params);
}

/**
 * 删除分组
 */
export async function deleteTrainingGroupApi(data: { ids: number }) {
  return requestClient.delete('/course/group/delete', { data });
}

/**
 * 编辑分组
 */
export async function updateTrainingGroupApi(
  params: TrainingGroupInfo,
  id: number,
) {
  return requestClient.put(`/course/group/update/${id}`, params);
}
