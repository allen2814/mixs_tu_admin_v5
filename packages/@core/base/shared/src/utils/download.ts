import { openWindow } from './window';

interface DownloadOptions<T = string> {
  fileName?: string;
  source: T;
  target?: string;
}

const DEFAULT_FILENAME = 'downloaded_file';

/**
 * 通过 URL 下载文件，支持跨域
 * @throws {Error} - 当下载失败时抛出错误
 */
export async function downloadFileFromUrl({
  fileName,
  source,
  target = '_blank',
}: DownloadOptions): Promise<void> {
  if (!source || typeof source !== 'string') {
    throw new Error('Invalid URL.');
  }

  if (/iP/.test(window.navigator.userAgent)) {
    console.error('Your browser does not support download!');
    return;
  }

  try {
    // 使用 fetch 获取文件内容，确保能正确处理跨域和认证
    const response = await fetch(source, {
      credentials: 'include', // 包含认证信息
      method: 'GET',
      mode: 'cors',
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const blob = await response.blob();

    if (blob.size === 0) {
      throw new Error('Downloaded file is empty');
    }

    // 从响应头获取文件名
    const contentDisposition = response.headers.get('content-disposition');
    let finalFileName = fileName;

    if (contentDisposition) {
      const fileNameMatch = contentDisposition.match(
        /filename[^;=\n]*=((['"]).*?\2|[^;\n]*)/,
      );
      if (fileNameMatch && fileNameMatch[1]) {
        finalFileName = fileNameMatch[1].replaceAll(/['"]/g, '');
      }
    }

    // 使用 Blob 下载
    downloadFileFromBlob({
      fileName: finalFileName || resolveFileName(source, fileName),
      source: blob,
    });
  } catch (error) {
    console.error('Download failed:', error);
    // 如果 fetch 失败，回退到直接链接下载
    try {
      // 尝试添加下载参数
      const downloadUrl = source.includes('?')
        ? `${source}&download=1`
        : `${source}?download=1`;
      triggerDownload(downloadUrl, resolveFileName(source, fileName));
    } catch (fallbackError) {
      console.error('Fallback download failed:', fallbackError);
      // 最后的回退方案：在新窗口中打开，但添加下载提示
      const finalUrl = source.includes('?')
        ? `${source}&download=1`
        : `${source}?download=1`;
      openWindow(finalUrl, { target });
    }
  }
}

/**
 * 通过 Base64 下载文件
 */
export function downloadFileFromBase64({ fileName, source }: DownloadOptions) {
  if (!source || typeof source !== 'string') {
    throw new Error('Invalid Base64 data.');
  }

  const resolvedFileName = fileName || DEFAULT_FILENAME;
  triggerDownload(source, resolvedFileName);
}

/**
 * 通过图片 URL 下载图片文件
 */
export async function downloadFileFromImageUrl({
  fileName,
  source,
}: DownloadOptions) {
  const base64 = await urlToBase64(source);
  downloadFileFromBase64({ fileName, source: base64 });
}

/**
 * 通过 Blob 下载文件
 */
export function downloadFileFromBlob({
  fileName = DEFAULT_FILENAME,
  source,
}: DownloadOptions<Blob>): void {
  if (!(source instanceof Blob)) {
    throw new TypeError('Invalid Blob data.');
  }

  const url = URL.createObjectURL(source);
  triggerDownload(url, fileName);
}

/**
 * 下载文件，支持 Blob、字符串和其他 BlobPart 类型
 */
export function downloadFileFromBlobPart({
  fileName = DEFAULT_FILENAME,
  source,
}: DownloadOptions<BlobPart>): void {
  // 如果 data 不是 Blob，则转换为 Blob
  const blob =
    source instanceof Blob
      ? source
      : new Blob([source], { type: 'application/octet-stream' });

  // 创建对象 URL 并触发下载
  const url = URL.createObjectURL(blob);
  triggerDownload(url, fileName);
}

export function downloadByOnlineUrl(url: string, filename: string) {
  urlToBase64(url).then((base64) => {
    downloadByBase64(base64, filename);
  });
}

export function downloadByBase64(buf: string, filename: string) {
  const base64Buf = dataURLtoBlob(buf);
  downloadFileFromBlobPart({
    fileName: filename,
    source: base64Buf,
  });
}

export function dataURLtoBlob(base64Buf: string): Blob {
  const arr = base64Buf.split(',');
  const typeItem = arr[0];
  if (!typeItem) {
    throw new Error('Invalid base64 data');
  }
  const mimeMatch = typeItem.match(/:(.*?);/);
  const mime = mimeMatch?.[1] || 'application/octet-stream';
  const bstr = window.atob(arr[1] || '');
  let n = bstr.length;
  const u8arr = new Uint8Array(n);
  while (n--) {
    u8arr[n] = bstr.codePointAt(n) || 0;
  }
  return new Blob([u8arr], { type: mime });
}

/**
 * img url to base64
 * @param url
 */
export function urlToBase64(url: string, mineType?: string): Promise<string> {
  return new Promise((resolve, reject) => {
    let canvas = document.createElement('CANVAS') as HTMLCanvasElement | null;
    const ctx = canvas?.getContext('2d');
    const img = new Image();
    // 设置跨域属性
    img.crossOrigin = 'anonymous';
    img.addEventListener('load', () => {
      if (!canvas || !ctx) {
        return reject(new Error('Failed to create canvas.'));
      }
      canvas.height = img.height;
      canvas.width = img.width;
      ctx.drawImage(img, 0, 0);
      const dataURL = canvas.toDataURL(mineType || 'image/png');
      canvas = null;
      resolve(dataURL);
    });
    img.addEventListener('error', (error) => {
      console.error('Image load error:', error);
      reject(
        new Error(
          'Failed to load image. This might be due to CORS restrictions.',
        ),
      );
    });

    img.src = url;
  });
}

/**
 * 通用下载触发函数
 * @param href - 文件下载的 URL
 * @param fileName - 下载文件的名称，如果未提供则自动识别
 * @param revokeDelay - 清理 URL 的延迟时间 (毫秒)
 */
export function triggerDownload(
  href: string,
  fileName: string | undefined,
  revokeDelay: number = 100,
): void {
  const defaultFileName = 'downloaded_file';
  const finalFileName = fileName || defaultFileName;

  const link = document.createElement('a');
  link.href = href;
  link.download = finalFileName;
  link.style.display = 'none';

  // 检查浏览器是否支持 download 属性
  if (link.download === undefined) {
    // 对于不支持 download 属性的浏览器，尝试在新窗口中打开
    // 但添加下载参数提示服务器这是一个下载请求
    const downloadUrl = href.includes('?')
      ? `${href}&download=1`
      : `${href}?download=1`;
    link.href = downloadUrl;
    link.setAttribute('target', '_blank');
  }

  document.body.append(link);
  link.click();
  link.remove();

  // 清理临时 URL 以释放内存（仅对 blob URL）
  if (href.startsWith('blob:')) {
    setTimeout(() => URL.revokeObjectURL(href), revokeDelay);
  }
}

function resolveFileName(url: string, fileName?: string): string {
  return fileName || url.slice(url.lastIndexOf('/') + 1) || DEFAULT_FILENAME;
}
