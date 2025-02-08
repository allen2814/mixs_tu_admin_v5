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
