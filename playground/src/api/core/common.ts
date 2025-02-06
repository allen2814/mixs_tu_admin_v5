import { requestClient } from '../request';

export function changeSwitch(
  params: { [x: number]: boolean | number | string },
  id: number,
  path: string,
) {
  const url = `${path}/${id}`;
  return requestClient.put<any>(url, params);
}
