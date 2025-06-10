import { requestClient } from '../request';

/**
 * 获取故事收入列表
 */
export async function getStorySavingIncomeListApi(params: {
  user_story_id: string;
}) {
  return requestClient.get('/creator/v1/story/manuscript_fee_list', { params });
}

/**
 * 获取故事打款列表
 */
export async function getStorySavingPayListApi(params: {
  page: number;
  pageSize: number;
}) {
  return requestClient.get('/creator/v1/story/remittance_list', { params });
}
