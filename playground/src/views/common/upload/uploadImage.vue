<script lang="ts" setup>
import { computed, nextTick, ref, useAttrs, watch } from 'vue';

import { useAppConfig } from '@vben/hooks';

import { message, Upload } from 'ant-design-vue';

import { UploadContentImage } from '#/views/common/upload';

import { useUpload } from './upload-custom-cover';
import { getImageDimensions } from './upload-utils';
import { uploadApiByItem } from './uploadStorage';

export interface ImageFileInfo {
  format: string;
  height: number;
  size: number;
  width: number;
}

interface Props {
  aspectRatio?: string;
  /** 单图时由父组件传入预览列表；多图时用 v-model:imageUrls，可省略 */
  fileList?: any[];
  formApi?: any;
  height?: number;
  /** 上传张数上限；多图语义仅在 useMultiImageUrls 为 true 时生效 */
  maxCount?: number;
  onFileChange?: (file: File, info: ImageFileInfo) => void;
  path: string;
  size?: number;
  title?: string;
  type?: string;
  /**
   * 为 true 且 maxCount 大于 1：多图 + v-model:imageUrls + 列表双向同步。
   * 未传或 false：旧版单图（强制 max-count=1，change 只发单个 URL 字符串，用 fileList 回显）
   */
  useMultiImageUrls?: boolean;
  width?: number;
}

defineOptions({ inheritAttrs: false });

const props = withDefaults(defineProps<Props>(), {
  aspectRatio: undefined,
  fileList: () => [],
  formApi: undefined,
  height: undefined,
  maxCount: 1,
  onFileChange: undefined,
  size: undefined,
  title: undefined,
  type: undefined,
  useMultiImageUrls: false,
  width: undefined,
});

const emit = defineEmits<{
  change: [value: string | string[]];
}>();

const imageUrls = defineModel<string[]>('imageUrls', { default: () => [] });

const {
  aspectRatio,
  fileList,
  height,
  maxCount,
  onFileChange,
  path,
  size,
  title,
  type,
  useMultiImageUrls,
  width,
} = props;

const isMulti = computed(() => !!useMultiImageUrls && maxCount > 1);

/** 非多图模式一律单张，与历史页面行为一致 */
const uploadMaxCount = computed(() => (useMultiImageUrls ? maxCount : 1));

const attrs = useAttrs();
const rootBind = computed(() => {
  const a = attrs as Record<string, any>;
  return { class: a.class, onBlur: a.onBlur, style: a.style };
});
const passthroughUploadAttrs = computed(() => {
  const a = { ...(attrs as Record<string, any>) };
  delete a.class;
  delete a.onBlur;
  delete a.onChange;
  delete a.onInput;
  delete a['onUpdate:modelValue'];
  delete a.style;
  return a;
});

const { oss } = useAppConfig(import.meta.env, import.meta.env.PROD);

function fileListUrlKey(list: unknown): string {
  if (!Array.isArray(list) || list.length === 0) {
    return '';
  }
  return list
    .map((f: any) => {
      if (f?.url && String(f.url).startsWith('http')) {
        return f.url;
      }
      const rel = f?.response?.url;
      return rel ? `${oss}/${rel}` : '';
    })
    .filter(Boolean)
    .join('\n');
}

const newFileList = ref<any[]>([]);

function imageUrlsJoinKey(urls: string[]) {
  return urls.filter(Boolean).join('\n');
}

function fileToPublicUrl(file: any): string {
  if (!file) {
    return '';
  }
  if (file.url && String(file.url).startsWith('http')) {
    return file.url;
  }
  const rel = file.response?.url;
  return rel ? `${oss}/${rel}` : '';
}

function isUploadFinished(file: any): boolean {
  const s = file?.status;
  return !s || s === 'done' || s === 'success';
}

function collectDoneUrls(): string[] {
  return (newFileList.value || [])
    .filter((f: any) => isUploadFinished(f))
    .map((f: any) => fileToPublicUrl(f))
    .filter(Boolean);
}

/** 多图：父级（如弹窗打开）改了 imageUrls 时再灌入 Upload；若与当前列表一致则不动，避免删掉后被旧 model 顶回去 */
watch(
  () =>
    isMulti.value
      ? imageUrlsJoinKey(imageUrls.value)
      : fileListUrlKey(fileList),
  () => {
    if (isMulti.value) {
      const key = imageUrlsJoinKey(imageUrls.value);
      const cur = imageUrlsJoinKey(collectDoneUrls());
      if (key === cur) {
        return;
      }
      newFileList.value = imageUrls.value.filter(Boolean).map((url, i) => ({
        name: url.split('/').pop() || `img-${i}`,
        status: 'done',
        uid: `u-${i}-${String(url).slice(-24)}`,
        url,
      }));
    } else {
      newFileList.value = Array.isArray(fileList)
        ? fileList.map((x: any) => ({ ...x }))
        : [];
    }
  },
  { immediate: true },
);

/** 多图：以 Upload 的 fileList 为准同步到 v-model（删除/排序后 Ant 已先更新 v-model，比 @remove+nextTick 可靠） */
watch(
  newFileList,
  () => {
    if (!isMulti.value) {
      return;
    }
    const urls = collectDoneUrls();
    const key = imageUrlsJoinKey(urls);
    const ik = imageUrlsJoinKey(imageUrls.value);
    if (key === ik) {
      return;
    }
    imageUrls.value = urls;
    emit('change', urls);
  },
  { deep: true },
);

function syncSingleToForm(val: string) {
  emit('change', val);
}

function syncMultiToModel(urls: string[]) {
  imageUrls.value = urls;
  emit('change', urls);
}

const beforeUpload = async (file: File) => {
  await useUpload(file, {
    aspectRatio,
    height,
    size,
    width,
  });
  if (onFileChange && file.type.startsWith('image/')) {
    try {
      const { height: h, width: w } = await getImageDimensions(file);
      const format = (file.name.split('.').pop() || '').toLowerCase();
      onFileChange(file, {
        format,
        height: h,
        size: file.size,
        width: w,
      });
    } catch {
      // 获取尺寸失败时已在上传工具中提示
    }
  }
};

async function customRequest(info: any) {
  try {
    if (type) {
      info.propstype = type;
    }
    const res = await uploadApiByItem(info, path);
    const url = `${oss}/${res?.item?.response?.url}`;
    if (res.success) {
      message.success('上传成功');
      info.onSuccess!(res.success);
      if (isMulti.value) {
        await nextTick();
        let urls = collectDoneUrls();
        if (url && !urls.includes(url)) {
          urls = [...urls, url];
        }
        syncMultiToModel(urls);
      } else {
        syncSingleToForm(url);
      }
    }
  } catch {
    info.onError!('上传失败');
  }
}

const handleRemove = () => {
  if (isMulti.value) {
    return;
  }
  newFileList.value = [];
  syncSingleToForm('');
};
</script>
<template>
  <div v-bind="rootBind">
    <Tooltip :title="title">
      <Upload
        :before-upload="beforeUpload"
        :custom-request="customRequest"
        :max-count="uploadMaxCount"
        accept="image/*"
        list-type="picture-card"
        v-bind="passthroughUploadAttrs"
        v-model:file-list="newFileList"
        @remove="handleRemove"
      >
        <UploadContentImage />
      </Upload>
    </Tooltip>
  </div>
</template>
