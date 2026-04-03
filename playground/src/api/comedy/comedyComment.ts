import type { BaseListApiParams } from '../typings';

import type { BatchComedyCommentFormData } from '#/views/comedy/comedyComment/typings';

import dayjs from 'dayjs';

import { requestClient } from '../request';

export interface ComedyCommentListParams extends BaseListApiParams {
  anime_id?: number;
  episode_id?: number;
  search_key?: string;
  show_user?: boolean;
  type_id?: number;
  user_id?: number;
}

/** 评论列表 */
export async function getComedyCommentListApi(params: ComedyCommentListParams) {
  return requestClient.get('/behavior/episode/comment/list', {
    params,
  });
}

function formatDt(v: any): string {
  return v ? dayjs(v).format('YYYY-MM-DD HH:mm:ss') : '';
}

/** 新增评论（图2：date_type、date_range、date、episode_id、anime_id、user_id、title、content） */
export async function createComedyCommentApi(form: Record<string, any>) {
  const date_type = Number(form.date_type);
  const now = dayjs().format('YYYY-MM-DD HH:mm:ss');
  let date = now;
  let date_range: string[] = [now, now];

  if (date_type === 3 && form.date) {
    date = formatDt(form.date);
    date_range = [date, date];
  } else if (date_type === 4 && form.date_range?.length === 2) {
    const a = formatDt(form.date_range[0]);
    const b = formatDt(form.date_range[1]);
    date_range = [a, b];
    date = a;
  }

  return requestClient.post('/behavior/episode/comment/create', {
    anime_id: form.anime_id,
    content: form.content,
    date,
    date_range,
    date_type,
    episode_id: form.episode_id,
    title: form.title,
    user_id: form.user_id,
  });
}

/** 批量新增（图1：anime_id、start_time、end_time、episode_id、title、num、content_file） */
export async function createBatchComedyCommentApi(
  form: BatchComedyCommentFormData & { content?: string },
) {
  const range = form.date_range;
  const start_time = range?.[0] === null ? '' : formatDt(range[0]);
  const end_time = range?.[1] === null ? '' : formatDt(range[1]);
  return requestClient.post('/behavior/episode/comment/batch', {
    anime_id: form.anime_id,
    content_file: form.content,
    end_time,
    episode_id: form.episode_id,
    num: form.nums,
    start_time,
    title: form.title,
  });
}

/** 删除评论 */
export async function deleteComedyCommentApi(data: { ids: number }) {
  return requestClient.delete('/behavior/episode/comment/delete', { data });
}

/** 内容恢复 */
export async function recoverComedyCommentApi(id: number) {
  return requestClient.put('/behavior/episode/comment/recover', { id });
}
