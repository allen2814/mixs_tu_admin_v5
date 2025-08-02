import type { BaseListApiParams } from '../typings';

import type { TrainingCourseInfo } from '#/views/training/trainingCourse/typings';

import { requestClient } from '../request';

/**
 * 获取训练课程列表
 */
export async function getTrainingCourseListApi(params: BaseListApiParams) {
  return requestClient.get<{ items: TrainingCourseInfo }[]>(
    '/course/course/index',
    {
      params,
    },
  );
}

/**
 * 创建课程
 */
export async function createTrainingCourseApi(params: TrainingCourseInfo) {
  return requestClient.post('/course/course/save', params);
}

/**
 * 删除课程
 */
export async function deleteTrainingCourseApi(data: { ids: number }) {
  return requestClient.delete('/course/course/delete', { data });
}

/**
 * 编辑课程
 */
export async function updateTrainingCourseApi(
  params: TrainingCourseInfo,
  id: number,
) {
  return requestClient.put(`/course/course/update/${id}`, params);
}
