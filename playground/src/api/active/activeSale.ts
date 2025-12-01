import type { BaseListApiParams } from '../typings';

import type {
  ActiveSaleFormData,
  ActiveSaleInfo,
  ActiveSaleProductFormData,
  ActiveSaleProductInfo,
} from '#/views/active/activeSale/typings';

import { requestClient } from '../request';

/**
 * 获取秒杀活动列表
 */
export async function getActiveSaleListApi(
  params: BaseListApiParams & {
    discount?: number;
    display_time?: [string, string];
    status?: string;
    title?: string;
  },
) {
  return requestClient.get<ActiveSaleInfo[]>('/activity/sale/index', {
    params,
  });
}

/**
 * 创建秒杀活动
 */
export async function createActiveSaleApi(params: ActiveSaleFormData) {
  return requestClient.post(`/activity/sale/save`, params);
}

/**
 * 编辑秒杀活动
 */
export async function updateActiveSaleApi(
  params: ActiveSaleFormData,
  id: number,
) {
  return requestClient.put(`/activity/sale/update/${id}`, params);
}

/**
 * 删除秒杀活动
 */
export async function deleteActiveSaleApi(data: { ids: number }) {
  return requestClient.delete('/activity/sale/delete', { data });
}

/**
 * 获取秒杀活动商品列表
 */
export async function getActiveSaleProductListApi(
  params: BaseListApiParams & { flash_sale_id: number },
) {
  return requestClient.get<ActiveSaleProductInfo[]>(
    `/activity/sale/album/index`,
    {
      params,
    },
  );
}

/**
 * 创建秒杀活动商品
 */
export async function createActiveSaleProductApi(
  params: ActiveSaleProductFormData & { flash_sale_id: number; id?: number },
) {
  return requestClient.post(`/activity/sale/album/save`, params);
}

/**
 * 编辑秒杀活动商品排序
 */
export async function updateActiveSaleProductSortApi(
  id: number,
  params: { sort_order: number },
) {
  return requestClient.put(`/activity/sale/album/update/${id}`, params);
}

/**
 * 删除秒杀活动商品
 */
export async function deleteActiveSaleProductApi(data: { ids: number }) {
  return requestClient.delete('/activity/sale/album/delete', { data });
}
