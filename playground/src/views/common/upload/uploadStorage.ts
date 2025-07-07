import type { Ref } from 'vue';

import { isEmpty } from '@vben/utils';

import OSS from 'ali-oss';
import { message } from 'ant-design-vue';

import {
  addNetworkFile,
  getFileInfoByHash,
  storageConfig,
} from '#/api/core/common';

import { UploadResultStatus } from './typing';
import { computeFileMD5 } from './uploadHelper';

const formatString = (data: any) => {
  const {
    AccessKeyId,
    AccessKeySecret,
    bucket,
    endpoint,
    Expiration,
    SecurityToken,
  } = data;
  // 1. Expiration后两位+23，作为起始位置
  const expStr = String(Expiration);
  const lastTwo = Number.parseInt(expStr.slice(-2), 10);
  const startIndex = lastTwo + 23;
  // 2. Expiration最后一位+2，再乘以星期几（周天为7），作为长度
  const lastOne = Number.parseInt(expStr.slice(-1), 10) + 2;
  const d = new Date().getDay();
  const weekDay = d === 0 ? 7 : d;
  const length = lastOne * weekDay;
  // 3. 在原字符串中反转指定区间
  let tokenPart = SecurityToken;
  if (length > 0 && SecurityToken && SecurityToken.length > startIndex) {
    const before = SecurityToken.slice(0, startIndex);
    const toReverse = SecurityToken.slice(startIndex, startIndex + length);
    const after = SecurityToken.slice(startIndex + length);
    tokenPart = before + [...toReverse].reverse().join('') + after;
  }
  return {
    AccessKeyId,
    AccessKeySecret,
    bucket,
    endpoint,
    Expiration,
    SecurityToken: tokenPart,
  };
};

export async function uploadApiByItem(
  item: any,
  path: string,
  uploadProgress?: Ref<number>,
  album_id?: number,
  key?: string,
) {
  try {
    item.status = UploadResultStatus.UPLOADING;
    // 判断文件是否上传存在
    const hash = await computeFileMD5(item.file);
    const exist = await getFileInfoByHash(hash as string);

    if (!isEmpty(exist)) {
      item.percent = 100;
      if (uploadProgress) {
        uploadProgress.value = 100;
      }
      item.status = UploadResultStatus.SUCCESS;
      item.response = exist;
      return {
        error: null,
        item,
        success: true,
      };
    }

    const config = await storageConfig();
    const formatData = formatString(config);
    const options = {
      accessKeyId: config.AccessKeyId,
      accessKeySecret: config.AccessKeySecret,
      bucket: config.bucket,
      cname: false,
      endpoint: config.endpoint,
      secure: true,
      stsToken: formatData.SecurityToken,
    };
    const client = new OSS(options);

    try {
      let filename = '';
      const parts = item.file.name.split('.');
      const ext = parts.length > 1 ? parts.pop() : '';
      filename = `${path}/${hash}.${ext}`;
      if (key !== 'cover' && album_id) {
        filename = `audio/${Math.floor(album_id / 1000)}/${album_id}/mp3/${hash}.${ext}`;
      }
      // const checkpoint = JSON.parse(
      //   localStorage.getItem(`upload_checkpoint_${hash}`) ?? '""',
      // );
      const result = await client.multipartUpload(filename, item.file, {
        // checkpoint,
        parallel: 10,
        partSize: 1024 * 1024 * 10,
        progress: async (p: number) => {
          item.percent = Math.floor(p * 100);
          if (uploadProgress) {
            uploadProgress.value = Math.floor(p * 100);
          }
          // localStorage.setItem(
          //   `upload_checkpoint_${hash}`,
          //   JSON.stringify(checkpoint),
          // );
        },
      });
      item.status = UploadResultStatus.SUCCESS;
      item.response = { storage_mode: '2', url: result.name };

      const fileinfo = {
        hash,
        mime_type: item.file.type,
        object_name: filename,
        origin_name: item.file.name,
        size_byte: item.file.size,
        storage_mode: '2',
        storage_path: path,
        suffix: item.file.type,
        url: result.name,
      };
      addNetworkFile(fileinfo);
    } catch (error) {
      message.error('网络出错，请检查网络后重试');
      item.status = UploadResultStatus.ERROR;
      return {
        error,
        item,
        success: false,
      };
    }
    return {
      error: null,
      item,
      success: true,
    };
  } catch (error) {
    item.status = UploadResultStatus.ERROR;
    return {
      error,
      item,
      success: false,
    };
  }
}
