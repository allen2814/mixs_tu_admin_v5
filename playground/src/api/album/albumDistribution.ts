import { requestClient } from '../request';

// 分销管理-剧集列表
export function getAlbumDistributionApi(params: any) {
  return requestClient.get('/distribution/album/index', {
    params,
  });
}

// 分销管理-别名列表
export function getAlbumDistributionListApi(params: any) {
  return requestClient.get('/distribution/album/list', {
    params,
  });
}

// 分销管理-别名编辑

export function updateAlbumDistributionApi(
  id: number,
  params: { alias_name?: string; product_id?: string },
) {
  return requestClient.put(`/distribution/album/update/${id}`, params);
}
// 分销管理-别名创建
export function createAlbumDistributionApi(data: any) {
  return requestClient.post('/distribution/album/save', data);
}

// 分销管理-别名删除
export function deleteAlbumDistributionApi(data: { ids: number }) {
  return requestClient.delete('/distribution/album/delete', { data });
}
