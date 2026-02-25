import type { BaseListApiParams } from '../typings';

import type {
  AppWallpaperCategoryFormData,
  AppWallpaperCategoryInfo,
} from '#/views/app/appWallpaperCategory/typings';

import { requestClient } from '../request';

/**
 * 壁纸分类列表
 */
export async function getAppWallpaperCategoryListApi(
  params?: BaseListApiParams,
) {
  return requestClient.get<AppWallpaperCategoryInfo[]>(
    '/app/wallpaper/category/index',
    { params },
  );
}

/**
 * 新增壁纸分类
 */
export async function createAppWallpaperCategoryApi(
  params: AppWallpaperCategoryFormData,
) {
  return requestClient.post('/app/wallpaper/category/save', params);
}

/**
 * 更新壁纸分类
 */
export async function updateAppWallpaperCategoryApi(
  params: AppWallpaperCategoryFormData,
  id: number,
) {
  return requestClient.put(`/app/wallpaper/category/update/${id}`, params);
}

/**
 * 删除壁纸分类
 */
export async function deleteAppWallpaperCategoryApi(data: { ids: number }) {
  return requestClient.delete('/app/wallpaper/category/delete', { data });
}
