import type { BaseListApiParams } from '../typings';

import type {
  FlashSaleActivityFormData,
  FlashSaleActivityInfo,
  FlashSaleProductFormData,
  FlashSaleProductInfo,
} from '#/views/active/activeSale/typings';

import { requestClient } from '../request';

/**
 * 获取秒杀活动列表
 */
export async function getFlashSaleActivityListApi(
  params: BaseListApiParams & {
    discount?: number;
    display_time?: [string, string];
    status?: string;
    title?: string;
  },
) {
  return requestClient.get<FlashSaleActivityInfo[]>('/activity/sale/index', {
    params,
  });
}

/**
 * 创建秒杀活动
 */
export async function createFlashSaleActivityApi(
  params: FlashSaleActivityFormData,
) {
  return requestClient.post(`/activity/sale/save`, params);
}

/**
 * 编辑秒杀活动
 */
export async function updateFlashSaleActivityApi(
  params: FlashSaleActivityFormData,
  id: number,
) {
  return requestClient.put(`/activity/sale/update/${id}`, params);
}

/**
 * 删除秒杀活动
 */
export async function deleteFlashSaleActivityApi(data: { ids: number }) {
  return requestClient.delete('/activity/sale/delete', { data });
}

/**
 * 获取秒杀活动商品列表
 */
export async function getFlashSaleProductListApi(
  params: BaseListApiParams & { flash_sale_id: number },
) {
  return requestClient.get<FlashSaleProductInfo[]>(
    `/activity/sale/album/index`,
    {
      params,
    },
  );
}

/**
 * 创建秒杀活动商品
 */
export async function createFlashSaleProductApi(
  params: FlashSaleProductFormData & { flash_sale_id: number; id?: number },
) {
  return requestClient.post(`/activity/sale/album/save`, params);
}

/**
 * 编辑秒杀活动商品排序
 */
export async function updateFlashSaleProductSortApi(
  id: number,
  params: { sort_order: number },
) {
  return requestClient.put(`/activity/sale/album/update/${id}`, params);
}

/**
 * 删除秒杀活动商品
 */
export async function deleteFlashSaleProductApi(data: { ids: number }) {
  return requestClient.delete('/activity/sale/album/delete', { data });
}
