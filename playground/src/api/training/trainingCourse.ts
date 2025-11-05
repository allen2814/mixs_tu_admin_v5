import type { BaseListApiParams } from '../typings';

import type {
  TrainingCourseBatchInfo,
  TrainingCourseInfo,
  TrainingCourseTeacherInfo,
} from '#/views/training/trainingCourse/typings';

import { requestClient } from '../request';

interface TrainingCourseChapterInfo extends BaseListApiParams {
  course_id?: number;
}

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

/**
 * 获取课程章节列表
 */
export async function getTrainingCourseChapterListApi(
  params: TrainingCourseChapterInfo,
) {
  return requestClient.get('/course/chapter/index', { params });
}

/**
 * 创建课程章节
 */
export async function createTrainingCourseChapterApi(
  params: TrainingCourseChapterInfo,
) {
  return requestClient.post('/course/chapter/save', params);
}

/**
 * 删除课程章节
 */
export async function deleteTrainingCourseChapterApi(data: { ids: number }) {
  return requestClient.delete('/course/chapter/delete', { data });
}

/**
 * 编辑课程章节
 */
export async function updateTrainingCourseChapterApi(
  params: TrainingCourseInfo,
  id: number,
) {
  return requestClient.put(`/course/chapter/update/${id}`, params);
}

/**
 * 获取课程批次列表
 */
export async function getTrainingCourseBatchListApi(
  params: TrainingCourseChapterInfo,
) {
  return requestClient.get('/course/batch/index', { params });
}

/**
 * 创建课程批次
 */
export async function createTrainingCourseBatchApi(
  params: TrainingCourseBatchInfo,
) {
  return requestClient.post('/course/batch/save', params);
}

/**
 * 编辑课程批次
 */
export async function updateTrainingCourseBatchApi(
  params: TrainingCourseBatchInfo,
  id: number,
) {
  return requestClient.put(`/course/batch/update/${id}`, params);
}

/**
 * 创建课程批次学员
 */
export async function createTrainingCourseBatchStudentApi(
  params: TrainingCourseBatchInfo,
) {
  return requestClient.post('/course/purchased/save', params);
}

interface TrainingCourseTeacherListParams {
  course_id: number;
}

/**
 * 获取课程联系方式列表
 */
export async function getTrainingCourseTeacherListApi(
  params: TrainingCourseTeacherListParams,
) {
  return requestClient.get('/course/teacher/index', { params });
}

/**
 * 创建课程联系方式
 */
export async function createTrainingCourseTeacherApi(
  params: TrainingCourseTeacherInfo,
) {
  return requestClient.post('/course/teacher/save', params);
}

/**
 * 更新课程联系方式
 */
export async function updateTrainingCourseTeacherApi(
  params: TrainingCourseTeacherInfo,
  id: number,
) {
  return requestClient.put(`/course/teacher/update/${id}`, params);
}

/**
 * 删除课程联系方式
 */
export async function deleteTrainingCourseTeacherApi(data: { ids: number }) {
  return requestClient.delete('/course/teacher/delete', { data });
}
