import type { BaseListApiParams } from '../typings';

import type { UserFeedbackFormData } from '#/views/user/userFeedback/typings';

import { requestClient } from '../request';

interface UserFeedbackListParams extends BaseListApiParams {
  name?: string;
  nickname?: string;
  user_id?: number;
}

/**
 * 获取用户反馈列表
 */
export function getFeedbackListApi(params: UserFeedbackListParams) {
  return requestClient.get('app/feedback/index', { params });
}

/**
 * 回复用户反馈
 */
export async function updateFeedbackApi(
  params: UserFeedbackFormData,
  id: number,
) {
  return requestClient.post(`/app/feedback/reply/${id}`, params);
}
