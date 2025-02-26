import type { BaseListApiParams } from '../typings';

import type {
  AlbumFeaturedItem,
  AlbumFeaturedTreeRootInfo,
} from '#/views/album/albumFeatured/typings';

import { requestClient } from '../request';

interface AlbumFeaturedListApiParams extends BaseListApiParams {
  category_id?: number;
  type?: number;
}

/**
 * 获取推荐位列表
 */
export async function getAlbumFeaturedListApi(
  params: AlbumFeaturedListApiParams,
) {
  return requestClient.get<AlbumFeaturedTreeRootInfo[]>(
    '/featured/category/index',
    {
      params,
    },
  );
}

/**
 * 创建推荐位
 */
export async function createAlbumFeaturedApi(
  params: AlbumFeaturedTreeRootInfo,
) {
  return requestClient.post('/featured/category/save', params);
}

/**
 * 编辑推荐位
 */
export async function updateAlbumFeaturedApi(
  params: AlbumFeaturedTreeRootInfo,
  id: number,
) {
  return requestClient.put(`/featured/category/update/${id}`, params);
}

/**
 * 删除推荐位
 */
export async function deleteAlbumFeaturedApi(data: { ids: number }) {
  return requestClient.delete('/featured/category/delete', { data });
}

/**
 * 获取子级推荐位列表
 */
export async function getAlbumFeaturedItemListApi(
  params: AlbumFeaturedListApiParams,
) {
  return requestClient.get<AlbumFeaturedTreeRootInfo[]>(
    '/featured/album/index',
    {
      params,
    },
  );
}

/**
 * 创建子级推荐位
 */
export async function createAlbumFeaturedItemApi(params: AlbumFeaturedItem) {
  return requestClient.post('/featured/album/save', params);
}

/**
 * 编辑子级推荐位
 */
export async function updateAlbumFeaturedItemApi(
  params: AlbumFeaturedItem,
  id: number,
) {
  return requestClient.put(`/featured/album/update/${id}`, params);
}

/**
 * 删除子级推荐位
 */
export async function deleteAlbumFeaturedItemApi(data: { ids: number }) {
  return requestClient.delete('/featured/album/delete', { data });
}
