import { h } from 'vue';

import { isNumber } from '@vben/utils';

export function formatNumber(
  number: number,
  isK = 1,
  fixed = 2,
  isNode = true,
) {
  const num = isNumber(number) ? number / isK : 0;
  if (num === 0) return '';
  if (!isNode) {
    return num.toFixed(fixed);
  }
  const formattedNumber = num.toFixed(fixed);
  const parts = formattedNumber.split('.');
  return h(
    'div',
    { style: { alignItems: 'baseline', display: 'inline-flex' } },
    [
      h('span', { style: { fontSize: '16px', fontWeight: 'bold' } }, parts[0]),
      fixed > 0 &&
        h('span', { style: { fontSize: '12px' } }, `.${parts[1] || '00'}`),
    ],
  );
}

export const formatNumber8 = (value: number | string) => {
  return typeof value === 'string'
    ? Number.parseFloat(value.replaceAll(',', '')) * 8
    : Number.parseFloat(value as unknown as string) * 8;
};

export const StorageEnum = {
  COS: '',
  LOCAL: 'http://backend.xiread.cn',
  OSS: 'http://oss-api-audio.zuidie.net',
  QIN: '',
};

export const storageModeEnum = {
  '1s': StorageEnum.LOCAL,
  '2s': StorageEnum.OSS,
  '3s': StorageEnum.QIN,
  '4s': StorageEnum.COS,
};
export function attachUrl(path: string, defaultStorage = 'LOCAL') {
  if (path.indexOf('/') !== 0) {
    path = `/${path}`;
  }
  return storageModeEnum[defaultStorage as keyof typeof storageModeEnum] + path;
}
