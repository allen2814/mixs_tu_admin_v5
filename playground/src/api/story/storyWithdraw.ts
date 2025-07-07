import type { BaseListApiParams } from '../typings';

import type { StoryWithdrawInfo } from '#/views/story/storyWithdraw/typings';

import { requestClient } from '../request';
/**
 * 获取打款列表
 */
export async function getStoryWithdrawListApi(params: BaseListApiParams) {
  return requestClient.get<StoryWithdrawInfo[]>('/novel/remittance/index', {
    params,
  });
}
