import { downloadFileFromBlobPart } from '@vben/utils';

import { requestClient } from '../request';

interface Params {
  id: number | string;
  params: {
    [x: number]: boolean | number | string;
  };
  url: string;
}
export function changeSwitch(par: Params) {
  const { id, params, url } = par;
  return requestClient.put<any>(url, { ...params, id });
}

export function getFileInfoByHash(hash: string) {
  return requestClient.get('/system/getFileInfoByHash', {
    params: { hash },
  });
}

export function storageConfig() {
  return requestClient.get('/system/stsToken');
}

export function addNetworkFile(params = {}) {
  return requestClient.post('/system/addNetworkFile', params);
}

/**
 * 排序
 */
export async function updateSortApi(data: {
  id: number;
  params: Record<string, any>;
  path: string;
}) {
  const { id, params, path } = data;
  return requestClient.put(`${path}/${id}`, params);
}

/**
 * 取色
 */
export async function getCoverColorApi(url: string) {
  return requestClient.get('/album/audio/color', { params: { url } });
}

/**
 * 上传文件
 */
export async function uploadFileApi(data: any, path: string) {
  return requestClient.upload(path, data);
}

/**
 * 导出文件
 */
export function ExportFileApi(data: any, fileName: string, url: string) {
  return requestClient.post(url, data, {
    headers: {
      'content-description': 'download',
      'Content-Transfer-Encoding': 'binary',
    },
    responseReturn: 'raw',
    responseType: 'blob',
    transformResponse: (data) => {
      downloadFileFromBlobPart({
        fileName,
        source: data,
      });
    },
  });
}
