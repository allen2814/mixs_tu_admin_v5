import { message } from 'ant-design-vue';

export const useUpload = (
  file: Blob,
  {
    aspectRatio,
    height,
    size = 15,
    width,
  }: { aspectRatio?: string; height?: number; size?: number; width?: number },
) => {
  const img = new Image();
  img.src = URL.createObjectURL(file);
  return new Promise<boolean>((resolve) => {
    img.addEventListener('load', () => {
      const { height: hei, width: wid } = img;
      const isLt = file.size / 1024 / 1024 < size;
      if (!isLt) {
        message.error(`图片大小不能超过${size}MB!`);
        return;
      }
      if (aspectRatio) {
        const [numerator, denominator] = aspectRatio
          .split('/')
          .map(Number) as any;
        const isAspectRatio = wid / hei === numerator / denominator;
        if (!isAspectRatio) {
          message.error(`图片宽/高比例为${aspectRatio}`);
          return;
        }
      }
      if (height && hei !== height && width && wid !== width && !aspectRatio) {
        message.error(`封面图片尺寸为${width}x${height}!`);
        return;
      }
      resolve(true);
    });
  });
};
