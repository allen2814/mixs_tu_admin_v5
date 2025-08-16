import type { BaseListApiParams } from '../typings';

import type { TrainingOrderInfo } from '#/views/training/trainingOrder/typings';

import { requestClient } from '../request';

/**
 * 获取训练订单列表
 */
export async function getTrainingOrderListApi(params: BaseListApiParams) {
  return requestClient.get<{ items: TrainingOrderInfo[]; sum_money: number }>(
    '/course/order/index',
    {
      params,
    },
  );
}
