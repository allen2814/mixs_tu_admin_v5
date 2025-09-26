import type { BaseListApiParams } from '../typings';

import type { TrainingTakeorderInfo } from '#/views/training/trainingTakeorder/typings';

import { requestClient } from '../request';

interface TrainingAudioInfo extends BaseListApiParams {
  audio_order_id: number;
  id?: number;
}

/**
 * 获取配音任务列表
 */
export async function getTrainingTakeorderListApi(params: BaseListApiParams) {
  return requestClient.get<{ list: TrainingTakeorderInfo[]; total: number }>(
    '/behavior/dubbing/task/list',
    {
      params,
    },
  );
}

/**
 * 创建配音任务
 */
export async function createTrainingTakeorderApi(
  params: TrainingTakeorderInfo,
) {
  return requestClient.post('/behavior/dubbing/task/create', params);
}
/**
 * 编辑配音任务
 */
export async function updateTrainingTakeorderApi(
  params: TrainingTakeorderInfo,
) {
  return requestClient.put(`/behavior/dubbing/task/update`, params);
}

/**
 * 获取配音任务标签列表
 */
export async function getTrainingTagsListApi(params: TrainingAudioInfo) {
  return requestClient.get<{ list: TrainingTakeorderInfo[]; total: number }>(
    '/behavior/dubbing/tag/list',
    {
      params,
    },
  );
}

/**
 * 创建配音任务标签
 */
export async function createTrainingTagsApi(params: TrainingTakeorderInfo) {
  return requestClient.post('/behavior/dubbing/tag/create', params);
}
/**
 * 编辑配音任务标签
 */
export async function updateTrainingTagsApi(params: TrainingTakeorderInfo) {
  return requestClient.put(`/behavior/dubbing/tag/update`, params);
}

/**
 * 删除配音任务标签
 */
export async function deleteTrainingTagsApi(data: { ids: number }) {
  return requestClient.delete(`/behavior/dubbing/tag/delete`, {
    data,
  });
}

/**
 * 获取配音任务音频列表
 */
export async function getTrainingAudioListApi(params: TrainingAudioInfo) {
  return requestClient.get<{ list: TrainingTakeorderInfo[]; total: number }>(
    '/behavior/dubbing/audio/list',
    {
      params,
    },
  );
}

/**
 * 创建配音任务音频
 */
export async function createTrainingAudioApi(params: TrainingTakeorderInfo) {
  return requestClient.post('/behavior/dubbing/audio/create', params);
}

/**
 * 编辑配音任务音频
 */
export async function updateTrainingAudioApi(params: TrainingTakeorderInfo) {
  return requestClient.put(`/behavior/dubbing/audio/update`, params);
}
