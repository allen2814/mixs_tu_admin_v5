import { message } from 'ant-design-vue';
import dayjs from 'dayjs';

export const getMediaDuration = (file: File): Promise<number> => {
  return new Promise((resolve, reject) => {
    const media = file.type.startsWith('video/')
      ? document.createElement('video')
      : document.createElement('audio');

    media.addEventListener('loadedmetadata', () => {
      const duration = Math.floor(media.duration);
      URL.revokeObjectURL(media.src);
      resolve(duration);
    });

    media.addEventListener('error', (e) => {
      message.error('媒体文件加载错误，上传的文件可能已损坏');
      URL.revokeObjectURL(media.src);
      reject(e);
    });
    const objectUrl = URL.createObjectURL(file);
    media.src = objectUrl;
    media.load();
  });
};

export const formatDuration = (
  info: number | string,
  setValues: (values: any) => void,
  fieldName?: string,
) => {
  if (typeof info === 'number' && !Number.isNaN(info)) {
    const hours = Math.floor(info / 3600);
    const minutes = Math.floor((info % 3600) / 60);
    const seconds = info % 60;

    const duration = dayjs()
      .hour(hours)
      .minute(minutes)
      .second(seconds)
      .format('HH:mm:ss');
    setValues({
      duration,
    });
  }
  if (typeof info === 'string') {
    setValues({
      [fieldName || 'url']: info,
    });
  }
};
