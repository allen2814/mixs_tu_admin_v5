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

/** 路径随机段：避免依赖 randomUUID（HTTP/旧 WebView 等环境可能不可用） */
function randomPathSegmentId(): string {
  const c = globalThis.crypto as Crypto | undefined;
  if (typeof c?.randomUUID === 'function') {
    return c.randomUUID().replaceAll('-', '');
  }
  if (typeof c?.getRandomValues === 'function') {
    const buf = new Uint8Array(16);
    c.getRandomValues(buf);
    return [...buf].map((b) => b.toString(16).padStart(2, '0')).join('');
  }
  return `${Date.now().toString(16)}${Math.random().toString(16).slice(2, 18)}`
    .padEnd(32, '0')
    .slice(0, 32);
}

// 断点续传相关的工具函数
const getCheckpointKey = (hash: string) => `upload_checkpoint_${hash}`;
const getUploadStatusKey = (hash: string) => `upload_status_${hash}`;

const saveCheckpoint = (hash: string, checkpoint: any) => {
  try {
    localStorage.setItem(getCheckpointKey(hash), JSON.stringify(checkpoint));
  } catch (error) {
    console.warn('保存断点信息失败:', error);
  }
};

const loadCheckpoint = (hash: string) => {
  try {
    const checkpointStr = localStorage.getItem(getCheckpointKey(hash));
    return checkpointStr ? JSON.parse(checkpointStr) : null;
  } catch (error) {
    console.warn('加载断点信息失败:', error);
    return null;
  }
};

const clearCheckpoint = (hash: string) => {
  try {
    localStorage.removeItem(getCheckpointKey(hash));
    localStorage.removeItem(getUploadStatusKey(hash));
  } catch (error) {
    console.warn('清除断点信息失败:', error);
  }
};

const saveUploadStatus = (hash: string, status: string) => {
  try {
    localStorage.setItem(getUploadStatusKey(hash), status);
  } catch (error) {
    console.warn('保存上传状态失败:', error);
  }
};

const getUploadStatus = (hash: string) => {
  try {
    return localStorage.getItem(getUploadStatusKey(hash));
  } catch (error) {
    console.warn('获取上传状态失败:', error);
    return null;
  }
};

/**
 * getFileInfoByHash 与 multipart 成功后的 item.response 字段可能不一致，
 * 统一成 { storage_mode, url }，url 为 OSS 对象路径（与 result.name 一致），供 `${oss}/${url}` 拼接。
 */
function normalizeHashHitResponse(exist: any): {
  storage_mode: string;
  url: string;
} {
  let raw = exist;
  if (raw && typeof raw === 'object') {
    if (
      raw.data !== undefined &&
      raw.data !== null &&
      typeof raw.data === 'object'
    ) {
      raw = raw.data;
    } else if (
      raw.result !== undefined &&
      raw.result !== null &&
      typeof raw.result === 'object'
    ) {
      raw = raw.result;
    } else if (
      raw.item !== undefined &&
      raw.item !== null &&
      typeof raw.item === 'object'
    ) {
      raw = raw.item;
    }
  }
  if (!raw || typeof raw !== 'object') {
    return { storage_mode: '2', url: '' };
  }
  let path =
    (typeof raw.url === 'string' && raw.url) ||
    (typeof raw.object_name === 'string' && raw.object_name) ||
    (typeof raw.objectName === 'string' && raw.objectName) ||
    (typeof raw.path === 'string' && raw.path) ||
    (typeof raw.key === 'string' && raw.key) ||
    '';
  if (
    typeof path === 'string' &&
    (path.startsWith('http://') || path.startsWith('https://'))
  ) {
    try {
      const pathname = new URL(path).pathname;
      path = pathname.startsWith('/') ? pathname.slice(1) : pathname;
    } catch {
      /* 保持 path */
    }
  }
  return {
    storage_mode: String(raw.storage_mode ?? '2'),
    url: path,
  };
}

// const formatString = (data: any) => {
//   const {
//     AccessKeyId,
//     AccessKeySecret,
//     bucket,
//     endpoint,
//     Expiration,
//     SecurityToken,
//   } = data;
//   // 1. Expiration后两位+23，作为起始位置
//   const expStr = String(Expiration);
//   const lastTwo = Number.parseInt(expStr.slice(-2), 10);
//   const startIndex = lastTwo + 23;
//   // 2. Expiration最后一位+2，再乘以星期几（周天为7），作为长度
//   const lastOne = Number.parseInt(expStr.slice(-1), 10) + 2;
//   const d = new Date().getDay();
//   const weekDay = d === 0 ? 7 : d;
//   const length = lastOne * weekDay;
//   // 3. 在原字符串中反转指定区间
//   let tokenPart = SecurityToken;
//   if (length > 0 && SecurityToken && SecurityToken.length > startIndex) {
//     const before = SecurityToken.slice(0, startIndex);
//     const toReverse = SecurityToken.slice(startIndex, startIndex + length);
//     const after = SecurityToken.slice(startIndex + length);
//     tokenPart = before + [...toReverse].reverse().join('') + after;
//   }
//   return {
//     AccessKeyId,
//     AccessKeySecret,
//     bucket,
//     endpoint,
//     Expiration,
//     SecurityToken: tokenPart,
//   };
// };

export async function uploadApiByItem(
  item: any,
  path: string,
  uploadProgress?: Ref<number>,
  album_id?: number,
  key?: string,
) {
  try {
    item.status = UploadResultStatus.UPLOADING;

    // 计算文件MD5
    const hash = await computeFileMD5(item.file);

    // 判断文件是否已上传
    const exist = await getFileInfoByHash(hash as string);
    if (!isEmpty(exist)) {
      item.percent = 100;
      if (uploadProgress) {
        uploadProgress.value = 100;
      }
      item.status = UploadResultStatus.SUCCESS;
      item.response = normalizeHashHitResponse(exist);
      // 清除可能存在的断点信息
      clearCheckpoint(hash as string);
      return {
        error: null,
        item,
        success: true,
      };
    }

    // 检查是否有未完成的上传
    const uploadStatus = getUploadStatus(hash as string);
    const checkpoint = loadCheckpoint(hash as string);

    if (uploadStatus === 'uploading' && checkpoint) {
      message.info('检测到未完成的上传，正在恢复...');
    }

    const config = await storageConfig();
    // const formatData = formatString(config);
    const options = {
      accessKeyId: config.AccessKeyId,
      accessKeySecret: config.AccessKeySecret,
      bucket: config.bucket,
      cname: false,
      endpoint: config.endpoint,
      secure: true,
      stsToken: config.SecurityToken,
    };
    const client = new OSS(options);

    try {
      let filename = '';
      const parts = item.file.name.split('.');
      const ext = parts.length > 1 ? parts.pop() : '';
      const pathSegmentHash = randomPathSegmentId();
      filename = `${path}/${pathSegmentHash}/${hash}.${ext}`;
      if (key !== 'cover' && album_id) {
        filename = `audio/${Math.floor(album_id / 1000)}/${album_id}/mp3/${hash}.${ext}`;
      }

      // 标记开始上传
      saveUploadStatus(hash as string, 'uploading');

      const result = await client.multipartUpload(filename, item.file, {
        checkpoint, // 使用断点信息
        parallel: 10, // 并发上传分片数
        partSize: 1024 * 1024 * 10, // 分片大小 10MB
        progress: async (p: number, checkpoint: any) => {
          item.percent = Math.floor(p * 100);
          if (uploadProgress) {
            uploadProgress.value = Math.floor(p * 100);
          }
          // 保存断点信息
          saveCheckpoint(hash as string, checkpoint);
        },
        retryMax: 3, // 最大重试次数
        timeout: 300_000, // 超时时间 60秒
      });

      // 上传成功，清除断点信息
      clearCheckpoint(hash as string);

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
        type: item.propstype,
        url: result.name,
      };

      await addNetworkFile(fileinfo);
    } catch (error: any) {
      console.error('上传失败:', error);

      // 如果是网络错误或超时，保留断点信息以便后续重试
      if (
        error.code === 'ConnectionTimeoutError' ||
        error.code === 'RequestTimeoutError' ||
        error.code === 'NetworkingError' ||
        error.message?.includes('timeout') ||
        error.message?.includes('network')
      ) {
        message.warning('网络连接超时，已保存上传进度，请稍后重试');
        // 保留断点信息，不清除
      } else {
        // 其他错误，清除断点信息
        clearCheckpoint(hash as string);
        message.error('上传失败，请重试');
      }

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

// 新增：清理所有断点信息的函数
export const clearAllCheckpoints = () => {
  try {
    const keys = Object.keys(localStorage);
    const checkpointKeys = keys.filter((key) =>
      key.startsWith('upload_checkpoint_'),
    );
    const statusKeys = keys.filter((key) => key.startsWith('upload_status_'));

    [...checkpointKeys, ...statusKeys].forEach((key) => {
      localStorage.removeItem(key);
    });

    message.success('已清理所有断点信息');
  } catch (error) {
    console.warn('清理断点信息失败:', error);
  }
};

// 新增：获取未完成上传的文件列表
export const getUnfinishedUploads = () => {
  try {
    const keys = Object.keys(localStorage);
    const statusKeys = keys.filter((key) => key.startsWith('upload_status_'));

    return statusKeys
      .map((key) => {
        const hash = key.replace('upload_status_', '');
        const status = localStorage.getItem(key);
        const checkpoint = loadCheckpoint(hash);

        return {
          checkpoint,
          hasCheckpoint: !!checkpoint,
          hash,
          status,
        };
      })
      .filter((item) => item.status === 'uploading');
  } catch (error) {
    console.warn('获取未完成上传列表失败:', error);
    return [];
  }
};
