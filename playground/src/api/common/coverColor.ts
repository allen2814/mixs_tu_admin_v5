import { requestClient } from '../request';

/**
 * 取色
 */
export async function getCoverColorApi(url: string) {
  return requestClient.get('/album/audio/color', { params: { url } });
}
