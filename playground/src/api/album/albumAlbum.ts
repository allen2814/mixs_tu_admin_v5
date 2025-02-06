import { requestClient } from '../request';

interface AlbumListParams {
  page: number;
  pageSize: number;
  platformType: string;
}

interface DeleteAlbumParams {
  album_id: number;
}

/**
 * 获取剧集列表
 */
export async function getAlbumListApi(params: AlbumListParams) {
  return requestClient.get<string[]>('/album/album/index', { params });
}
// /**
//  * 删除剧集
//  */
// export async function deleteAlbumApi(putData: DeleteAlbumData) {
//   return requestClient.put<string[]>('/system/getPermCode', putData);
// }
/**
 * 删除剧集
 */
export async function deleteAlbumApi(params: DeleteAlbumParams) {
  return requestClient.delete<string[]>(
    `/system/getPermCode/${params.album_id}`,
  );
}
