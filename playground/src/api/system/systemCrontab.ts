import type { BaseListApiParams } from '../typings';

import type {
  SystemCrontabInfo,
  SystemCrontabLogInfo,
} from '#/views/system/systemCrontab/typings';

import { requestClient } from '../request';

interface SystemCrontabLogListApiParams extends BaseListApiParams {
  crontab_id: number;
}

/**
 * 获取任务列表
 */
export async function getSystemCrontabListApi(params: BaseListApiParams) {
  return requestClient.get<SystemCrontabInfo[]>('/setting/crontab/index', {
    params,
  });
}

/**
 * 获取任务日志列表
 */
export async function getSystemCrontabLogListApi(
  params: SystemCrontabLogListApiParams,
) {
  return requestClient.get<SystemCrontabLogInfo[]>(
    '/setting/crontab/logPageList',
    {
      params,
    },
  );
}

/**
 * 创建任务
 */
export async function createSystemCrontabApi(params: SystemCrontabInfo) {
  return requestClient.post('/setting/crontab/save', params);
}

/**
 * 执行任务
 */
export async function runSystemCrontabApi(params: { id: number }) {
  return requestClient.post('/setting/crontab/run', params);
}

/**
 * 编辑任务
 */
export async function updateSystemCrontabApi(
  params: SystemCrontabInfo,
  ids: number,
) {
  return requestClient.put(`/setting/crontab/update/${ids}`, params);
}

/**
 * 删除任务
 */
export async function deleteSystemCrontabApi(data: { ids: number }) {
  return requestClient.delete('/setting/crontab/delete', { data });
}

/**
 * 删除任务日志
 */
export async function deleteSystemCrontabLogApi(data: { ids: number }) {
  return requestClient.delete('/setting/crontab/deleteCrontabLog', { data });
}
