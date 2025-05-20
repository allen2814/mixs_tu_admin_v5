import type { BaseListApiParams } from '../typings';

import { requestClient } from '../request';

/**
 * 获取连续包月数据
 */
export async function getHomeContinuousApi() {
  return requestClient.get('/dashboard/month/total');
}

/**
 * 获取连续包月数据
 */
export async function getHomeContinuousEchartsApi() {
  return requestClient.get('/dashboard/month/echarts');
}

/**
 * 获取连续包月表格数据
 */
export async function getHomeContinuousListApi(params: BaseListApiParams) {
  return requestClient.get('/dashboard/month/table', {
    params,
  });
}

/**
 * 获取连续包月饼图数据
 */
export async function getHomeContinuousPieApi() {
  return requestClient.get('/dashboard/month/pie');
}
