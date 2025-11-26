import type { SelectOption } from '@vben/types';

import type { BaseListApiParams } from '../typings';

import type {
  AlbumAlbumCvFormData,
  AlbumCvBatchFormData,
  AlbumFormData,
  AlbumInfo,
  AlbumRoleInfo,
  AlbumSoundFormData,
  AlbumSpreadSoundInfo,
  AlbumTeamBind,
} from '#/views/album/albumAlbum/typings';

import { downloadFileFromBlobPart } from '@vben/utils';

import { requestClient } from '../request';

interface AlbumSoundListParams extends BaseListApiParams {
  album_id?: number;
}

interface AlbumRoleListParams extends BaseListApiParams {
  album_id?: number;
  search_key?: string;
}

interface AlbumCvListParams extends BaseListApiParams {
  album_id?: number;
  type_id?: number;
}

interface AlbumListParams extends BaseListApiParams {
  platformType?: string;
}

interface AlbumSeriesListParams extends BaseListApiParams {
  keyword?: string;
}

interface DeleteAlbumParams {
  ids: number;
  remark?: string;
}

/**
 * 获取剧集列表
 */
export async function getAlbumListApi(params: AlbumListParams) {
  return requestClient.get<AlbumInfo[]>('/album/album/index', { params });
}

/**
 * 获取关联剧集列表
 */
export async function getAlbumSelectListApi(params: { keyword: string }) {
  return requestClient.get<AlbumInfo[]>('/album/album/select', { params });
}

/**
 * 获取关联剧集列表
 */
export async function getAlbumSeriesListApi(params: AlbumSeriesListParams) {
  return requestClient.get<SelectOption[]>('/album/album/series', { params });
}

/**
 * 创建剧集
 */
export async function createAlbumApi(params: AlbumFormData) {
  return requestClient.post<[]>('/album/album/save', params);
}

/**
 * 创建角色
 */
export async function createAlbumRoleApi(params: AlbumFormData) {
  return requestClient.post<[]>('/album/role/save', params);
}

/**
 * 编辑角色
 */
export async function updateAlbumRoleApi(params: AlbumFormData, ids: number) {
  return requestClient.put<any>(`/album/role/update/${ids}`, params);
}

/**
 * 编辑剧集
 */
export async function updateAlbumApi(params: AlbumFormData, ids: number) {
  return requestClient.put<any>(`/album/album/update/${ids}`, params);
}

/**
 * 剧集,音频审核
 */
export async function updateAlbumReviewApi(
  params: AlbumFormData,
  ids: number,
  path: string,
) {
  return requestClient.put<any>(`${path}/${ids}`, params);
}

/**
 * 删除剧集
 */
export async function deleteAlbumApi(data: DeleteAlbumParams) {
  return requestClient.delete<string[]>(`/album/album/delete`, {
    data,
  });
}

export async function albumTeamBindApi(params: AlbumTeamBind) {
  return requestClient.post<string[]>(`/album/team/bind`, params);
}

/**
 * 获取音频
 */
export async function getAlbumSoundListApi(params: AlbumSoundListParams) {
  return requestClient.get('/album/audio/index', { params });
}

/**
 * 创建音频
 */
export async function createAlbumSoundApi(params: AlbumSoundFormData) {
  return requestClient.post<[]>('/album/audio/save', params);
}

/**
 * 复制音频
 */
export async function copyAlbumSoundApi(params: {
  album_id: number;
  sound_ids: number[];
}) {
  return requestClient.post<[]>('/behavior/album/copy', params);
}

/**
 * 编辑音频
 */
export async function updateAlbumSoundApi(
  params: AlbumSoundFormData,
  ids: number,
) {
  return requestClient.put<any>(`/album/audio/update/${ids}`, params);
}

/**
 * 删除音频
 */
export async function deleteAlbumSoundApi(params: { ids: number }) {
  return requestClient.delete('/album/audio/delete', { params });
}

/**
 * 获取角色组列表
 */
export async function getAlbumRoleListApi(params: AlbumRoleListParams) {
  return requestClient.get<AlbumRoleInfo[]>('/album/role/index', { params });
}

/**
 * 获取角色下拉
 */
export async function getAlbumRoleSelectListApi(params: AlbumRoleListParams) {
  return requestClient.get<AlbumRoleInfo[]>('/album/role/list', { params });
}

/**
 * 删除角色组
 */
export async function deleteAlbumRoleApi(params: {
  album_id: number;
  role_id: number;
}) {
  return requestClient.delete('/album/role/album/delete', { params });
}

/**
 * 获取CV绑定列表
 */
export function getAlbumAlbumCvListApi(params: AlbumCvListParams) {
  return requestClient.get('/album/album/cv/index', { params });
}

/**
 * 创建CV绑定
 */
export function createAlbumAlbumCvApi(params: AlbumAlbumCvFormData) {
  return requestClient.post('/album/album/cv/save', params);
}

/**
 * 更新CV绑定
 */
export function updateAlbumAlbumCvApi(
  params: AlbumAlbumCvFormData,
  ids: number,
) {
  return requestClient.put<any>(`/album/album/cv/update/${ids}`, params);
}

/**
 * 删除V绑定
 */
export function deleteAlbumAlbumCvApi(params: { ids: number }) {
  return requestClient.delete('/album/album/cv/delete', { params });
}

/**
 * 获取CV下拉列表
 */
export function getAlbumCvInfoListApi(params: BaseListApiParams) {
  return requestClient.get('/album/cv/info', { params });
}

/**
 * 获取角色下拉列表
 */
export function getAlbumRoleInfoListApi(params: BaseListApiParams) {
  return requestClient.get('/album/role/index', { params });
}

/**
 * 获取素材推广列表
 */
export function getAlbumSpreadSoundListApi(params: BaseListApiParams) {
  return requestClient.get('/album/material/index', { params });
}

/**
 * 删除素材推广
 */
export function deleteAlbumSpreadSoundApi(params: { ids: number }) {
  return requestClient.delete('/album/material/delete', { params });
}

/**
 * 创建素材推广
 */
export function createAlbumSpreadSoundApi(params: AlbumSpreadSoundInfo) {
  return requestClient.post('/album/material/save', params);
}

/**
 * 编辑素材推广
 */
export function updateAlbumSpreadSoundApi(
  params: AlbumSpreadSoundInfo,
  ids: number,
) {
  return requestClient.put<any>(`/album/material/update/${ids}`, params);
}

/**
 * 批量上传CV
 */
export function uploadAlbumCvBatchApi(params: AlbumCvBatchFormData) {
  return requestClient.post('/album/cv/batch', params);
}

/**
 * 导出CV
 */
export function exportAlbumCvApi(data: any) {
  return requestClient.post('/album/cv/export', data, {
    headers: {
      'content-description': 'download',
      'Content-Transfer-Encoding': 'binary',
    },
    responseReturn: 'raw',
    responseType: 'blob',
    transformResponse: (data) => {
      downloadFileFromBlobPart({
        fileName: 'CV.xlsx',
        source: data,
      });
    },
  });
}
/**
 * 创建买断设置
 */
export function createAlbumBuyoutSettingApi(params: any) {
  return requestClient.post('/album/album/buyout', params);
}

/**
 * 获取买断设置详情
 */
export function getAlbumBuyoutSettingApi(album_id: number) {
  return requestClient.get(`/album/album/buyinfo/${album_id}`);
}

/**
 * 获取买断年限
 */
export function getAlbumBuyoutYearsApi(params: {
  type: number;
  type_id: number;
}) {
  return requestClient.get(`/copyright/album/year`, { params });
}

/**
 * 同步音频
 */
export function postSpreadSoundApi(data: { sound_ids: number[] }) {
  return requestClient.post('/album/material/album/audio', data);
}

/**
 * 同步音频撤销
 */
export function postSpreadSoundCancelApi(data: { sound_id: number }) {
  return requestClient.delete('/album/material/back/audio', { data });
}

/**
 * 获取版权信息
 */
export function getAlbumCopyrightApi(album_id: number) {
  return requestClient.get(`/album/album/copyright/${album_id}`);
}

/**
 * 获取推广网盘详情
 */
export function getAlbumBaiduDetailApi(album_id: number) {
  return requestClient.get(`/album/promotion/detail/${album_id}`);
}

/**
 * 更新推广网盘
 */
export function updateAlbumBaiduApi(
  params: {
    items: Array<{ code: string; key: number; url: string }>;
    requirement?: string;
  },
  album_id: number,
) {
  return requestClient.put<any>(`/album/promotion/update/${album_id}`, params);
}
