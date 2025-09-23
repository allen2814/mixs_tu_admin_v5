import type { BaseListApiParams } from '../typings';

import type { CommunityTopic } from '#/views/community/communityTopic/typings';

import { downloadFileFromBlobPart } from '@vben/utils';

import { requestClient } from '../request';

/**
 * 获取话题列表
 */
export async function getCommunityTopicListApi(params: BaseListApiParams) {
  return requestClient.get<CommunityTopic[]>('/social/topic/index', { params });
}
/**
 * 删除话题
 */
export async function deleteCommunityTopicApi(data: { ids: number }) {
  return requestClient.delete('/social/topic/delete', { data });
}
/**
 * 导出话题
 */
export function ExportCommunityTopicApi(data: any) {
  return requestClient.post('/social/topic/export', data, {
    headers: {
      'content-description': 'download',
      'Content-Transfer-Encoding': 'binary',
    },
    responseReturn: 'raw',
    responseType: 'blob',
    transformResponse: (data) => {
      downloadFileFromBlobPart({
        fileName: '内容.xlsx',
        source: data,
      });
    },
  });
}
