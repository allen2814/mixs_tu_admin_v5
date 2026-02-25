import type { BaseListApiParams } from '../typings';

import type {
  AppWallpaperFormData,
  AppWallpaperInfo,
} from '#/views/app/appWallpaper/typings';

import { requestClient } from '../request';

/**
 * 壁纸列表
 */
export async function getAppWallpaperListApi(params?: BaseListApiParams) {
  return requestClient.get<AppWallpaperInfo[]>('/app/wallpaper/index', {
    params,
  });
}

/**
 * 新增壁纸
 */
export async function createAppWallpaperApi(params: AppWallpaperFormData) {
  return requestClient.post('/app/wallpaper/save', params);
}

/**
 * 更新壁纸
 */
export async function updateAppWallpaperApi(
  params: AppWallpaperFormData,
  id: number,
) {
  return requestClient.put(`/app/wallpaper/update/${id}`, params);
}

/**
 * 删除壁纸
 */
export async function deleteAppWallpaperApi(data: { ids: number }) {
  return requestClient.delete('/app/wallpaper/delete', { data });
}
