import type { BaseListApiParams } from '../typings';

import type { NewYearOrderInfo } from '#/views/active/activeNewyear/typings';

import { requestClient } from '../request';

/**
 * 获取新年活动订单列表
 */
export async function getNewYearOrderListApi(
  params: BaseListApiParams & {
    id?: number;
    pay_time?: [string, string];
    pay_type?: number;
    receiver_phone?: string;
    status?: number;
    user_id?: number;
  },
) {
  return requestClient.get<NewYearOrderInfo[]>('/activity/order/index', {
    params,
  });
}

/**
 * 更新订单
 */
export async function updateOrderApi(params: NewYearOrderInfo) {
  return requestClient.put(`/activity/order/update/${params.id}`, params);
}
