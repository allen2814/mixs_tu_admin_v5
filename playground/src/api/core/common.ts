import { requestClient } from '../request';

interface Params {
  params: {
    [x: number]: boolean | number | string;
  };
  url: string;
}
export function changeSwitch(par: Params) {
  const { params, url } = par;
  return requestClient.put<any>(url, params);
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
