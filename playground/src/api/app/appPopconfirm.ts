import type { BaseListApiParams } from '../typings';

import type {
  PopconfirmFormData,
  PopconfirmInfo,
} from '#/views/app/appPopup/typings';

import { requestClient } from '../request';

/** 获取弹窗管理列表 */
export async function getAppPopconfirmListApi(params?: BaseListApiParams) {
  return requestClient.get<PopconfirmInfo[]>('/app/popconfirm/index', {
    params,
  });
}

/** 新增弹窗 */
export async function createAppPopconfirmApi(params: PopconfirmFormData) {
  return requestClient.post('/app/popconfirm/save', params);
}

/** 编辑弹窗 */
export async function updateAppPopconfirmApi(
  params: PopconfirmFormData,
  id: number,
) {
  return requestClient.put(`/app/popconfirm/update/${id}`, params);
}

/** 删除弹窗 */
export async function deleteAppPopconfirmApi(data: { ids: number }) {
  return requestClient.delete('/app/popconfirm/delete', { data });
}
