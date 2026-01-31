import type { BaseListApiParams } from '../typings';

import type { StoryInfo } from '#/views/story/storyStory/typings';

import { downloadFileFromBlobPart } from '@vben/utils';

import { requestClient } from '../request';

interface DeleteStoryParams {
  ids: number;
}

/**
 * 获取小说列表
 */
export async function getStoryListApi(params: BaseListApiParams) {
  return requestClient.get<StoryInfo[]>('/social/story/index', { params });
}

/**
 * 创建小说
 */
export async function createStoryApi(params: StoryInfo) {
  return requestClient.post('/social/story/save', params);
}

/**
 * 编辑小说
 */
export async function updateStoryApi(params: StoryInfo, id: number) {
  return requestClient.put(`/social/story/update/${id}`, params);
}

/**
 * 删除小说
 */
export async function deleteStoryApi(data: DeleteStoryParams) {
  return requestClient.delete<string[]>(`/social/story/delete`, {
    data,
  });
}

/**
 * 小说审核
 */
export async function updateStoryReviewApi(
  params: StoryInfo,
  ids: number,
  path: string,
) {
  return requestClient.put<any>(`${path}/${ids}`, params);
}

/**
 * 小说签约管理
 */
export async function updateStoryContractApi(
  params: StoryInfo,
  ids: number,
  path: string,
) {
  return requestClient.put<any>(`${path}/${ids}`, params);
}

/**
 * 获取章节详情
 */
export function storyMenuDetailApi(id: number | string) {
  return requestClient.get(`/novel/novel/detail/${id}`);
}

/** 章节列表分页响应 */
export interface StoryMenuListResponse {
  items: any[];
  pageInfo: {
    currentPage: number;
    total: number;
    totalPage: number;
  };
}

/**
 * 获取章节列表（分页）
 */
export function storyMenuListApi(
  id: number | string,
  params?: { page: number; pageSize: number },
) {
  return requestClient.get<StoryMenuListResponse>(`/novel/chapter/list/${id}`, {
    params: params ?? { page: 1, pageSize: 10 },
  });
}

/**
 * 小说章节更新
 */
export function storyMenuUpdateApi(params: any, id: number) {
  return requestClient.put(`/novel/chapter/update/${id}`, params);
}

/**
 * 小说章节格式化
 */
export function storyMenuFormatApi(params: { content: string }) {
  return requestClient.post(`/novel/chapter/format`, params);
}

/**
 * 小说章节创建
 */
export function storyMenuCreateApi(params: any) {
  return requestClient.post('/novel/chapter/save', params);
}

/**
 * 小说章节删除
 */
export function storyMenuDeleteApi(ids: number) {
  return requestClient.delete('/novel/chapter/delete', { data: { ids } });
}

/**
 * 获取章节排序
 */
export function storyMenuSortApi(id: number | string) {
  return requestClient.get('/novel/chapter/sort', {
    params: {
      story_id: Number(id),
    },
  });
}

/**
 * 获取平台用户列表
 */
export function getPlatformUserListApi(params: { keyword: string }) {
  return requestClient.get('/system/notice/platform/user', { params });
}

/**
 * 发送消息
 */
export function storyNoticeApi(params: any) {
  return requestClient.post('/platform/notice/save', params);
}

/**
 * 编辑稿费
 */
export function updateStoryFeeApi(params: any) {
  return requestClient.post(`/novel/manuscript/save`, params);
}

/**
 * 编辑打款
 */
export function updateStoryPayApi(params: any) {
  return requestClient.post('/novel/remittance/save', params);
}

/**
 * 导出小说
 */
export function ExportStoryApi(data: any) {
  return requestClient.post('/social/story/export', data, {
    headers: {
      'content-description': 'download',
      'Content-Transfer-Encoding': 'binary',
    },
    responseReturn: 'raw',
    responseType: 'blob',
    transformResponse: (data) => {
      downloadFileFromBlobPart({
        fileName: '小说.xlsx',
        source: data,
      });
    },
  });
}

/**
 * 批量上传章节
 */
export function importChaptersApi(file: File, story_id?: number) {
  return requestClient.upload('/novel/chapter/import/chapters', {
    file,
    story_id,
  });
}
