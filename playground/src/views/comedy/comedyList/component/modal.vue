<script lang="ts" setup>
import type { Ref } from 'vue';

import type { ComedyAnimeRow } from '../typings';

import { computed, markRaw, ref } from 'vue';

import { useVbenModal } from '@vben/common-ui';

import { useDebounceFn } from '@vueuse/core';
import { message } from 'ant-design-vue';

import { useVbenForm } from '#/adapter/form';
import {
  createComedyAnimeApi,
  getComedyAnimeListApi,
  getComedyCategoryListApi,
  getCoverColorApi,
  updateComedyAnimeApi,
} from '#/api';
import {
  extractRgbValues,
  formatRgbString,
} from '#/views/common/colorpicker/utils';
import UploadImage from '#/views/common/upload/uploadImage.vue';

const data = ref<{
  isUpdate?: boolean;
  platformType?: string;
  reload?: () => void;
  row?: ComedyAnimeRow;
}>({});

const fileList = computed(() => {
  const c = data.value.row?.cover;
  return c ? [{ url: c }] : [];
});

const themeNameKw = ref<string | undefined>();
const settingNameKw = ref<string | undefined>();
const bgNameKw = ref<string | undefined>();

const onThemeSearch = useDebounceFn((v: string) => {
  themeNameKw.value = v || undefined;
}, 400);
const onSettingSearch = useDebounceFn((v: string) => {
  settingNameKw.value = v || undefined;
}, 400);
const onBgSearch = useDebounceFn((v: string) => {
  bgNameKw.value = v || undefined;
}, 400);

const parentAnimeNameKw = ref<string | undefined>();
const onParentAnimeSearch = useDebounceFn((v: string) => {
  parentAnimeNameKw.value = v || undefined;
}, 400);

function createParentAnimeApiSelectProps() {
  return () => ({
    afterFetch: (res: any) => {
      const items = Array.isArray(res) ? res : (res?.list ?? res?.items ?? []);
      const selfId = data.value.row?.id;
      return items
        .filter((x: any) => !selfId || Number(x.id) !== Number(selfId))
        .map((x: any) => ({
          label: x.name ?? `ID ${x.id}`,
          value: x.id,
        }));
    },
    allowClear: true,
    api: getComedyAnimeListApi,
    filterOption: false,
    onClear: () => {
      parentAnimeNameKw.value = undefined;
    },
    onSearch: onParentAnimeSearch,
    params: {
      name: parentAnimeNameKw.value,
      page: 1,
      pageSize: 100,
      source: Number(data.value.platformType ?? '1'),
    },
    placeholder: '搜索漫剧名称',
    showSearch: true,
  });
}

function createCategoryApiSelectProps(
  category_id: 1 | 2 | 3,
  nameKw: Ref<string | undefined>,
  onSearch: (v: string) => void,
) {
  return () => ({
    afterFetch: (res: any) => {
      const items = Array.isArray(res) ? res : (res?.list ?? res?.items ?? []);
      return items.map((x: any) => ({
        label: x.name,
        value: x.id,
      }));
    },
    allowClear: true,
    api: getComedyCategoryListApi,
    filterOption: false,
    onClear: () => {
      nameKw.value = undefined;
    },
    onSearch,
    params: {
      category_id,
      name: nameKw.value,
      page: 1,
      pageSize: 100,
    },
    placeholder: '请选择',
    showSearch: true,
  });
}

const [BaseForm, { getValues, setValues, validate }] = useVbenForm({
  commonConfig: {
    componentProps: {
      class: 'w-4/5',
    },
  },
  layout: 'horizontal',
  schema: [
    {
      component: 'Input',
      componentProps: { allowClear: true },
      fieldName: 'name',
      label: '漫剧名称',
      rules: 'required',
    },
    {
      component: markRaw(UploadImage),
      componentProps: {
        aspectRatio: '1/1',
        filed: 'cover',
        fileList,
        onChange: async (res: string) => {
          try {
            const color = await getCoverColorApi(res);
            setValues({
              cover: res,
              cover_color: extractRgbValues(String(color.rgb ?? '')),
            });
          } catch {
            message.error('获取封面颜色失败');
          }
        },
        path: 'manage/album/cover',
        size: 5,
        title: '标准图，正方形，尺寸为：1：1',
      },
      disabledOnChangeListener: false,
      fieldName: 'cover',
      formItemClass: 'col-span-1',
      label: '封面',
      rules: 'required',
    },
    {
      component: 'ColorPicker',
      disabledOnChangeListener: false,
      fieldName: 'cover_color',
      label: '封面主色 RGB',
      rules: 'required',
    },
    {
      component: 'Textarea',
      componentProps: { allowClear: true, rows: 4 },
      fieldName: 'desc',
      label: '简介',
      rules: 'required',
    },
    {
      component: 'RadioGroup',
      componentProps: {
        options: [
          { label: '短剧', value: 1 },
          { label: '漫剧', value: 2 },
        ],
      },
      defaultValue: 2,
      fieldName: 'anime_type',
      label: '类型',
      rules: 'selectRequired',
    },
    {
      component: 'RadioGroup',
      componentProps: {
        options: [
          { label: '上架', value: 1 },
          { label: '待发布', value: 2 },
          { label: '定时上架中', value: 3 },
        ],
      },
      defaultValue: 1,
      fieldName: 'anime_status',
      label: '状态',
      rules: 'selectRequired',
    },
    {
      component: 'DatePicker',
      componentProps: {
        showTime: true,
        valueFormat: 'YYYY-MM-DD HH:mm:ss',
      },
      dependencies: {
        show: (values: Record<string, any>) =>
          Number(values?.anime_status) === 3,
        triggerFields: ['anime_status'],
      },
      fieldName: 'publish_time',
      label: '发布时间',
      rules: 'required',
    },
    {
      component: 'RadioGroup',
      componentProps: {
        options: [
          { label: '已完结', value: 1 },
          { label: '连载中', value: 2 },
        ],
      },
      defaultValue: 2,
      fieldName: 'serial_status',
      label: '连载状态',
      rules: 'selectRequired',
    },
    {
      component: 'RadioGroup',
      componentProps: {
        options: [
          { label: '全一季', value: 1 },
          { label: '多季', value: 2 },
        ],
      },
      defaultValue: 1,
      fieldName: 'series_type',
      label: '系列',
      rules: 'selectRequired',
    },
    {
      component: 'ApiSelect',
      componentProps: createParentAnimeApiSelectProps(),
      dependencies: {
        show: (values: Record<string, any>) =>
          Number(values?.series_type) === 2,
        triggerFields: ['series_type'],
      },
      fieldName: 'parent_anime_id',
      label: '上级漫剧',
      rules: 'required',
    },
    {
      component: 'Input',
      componentProps: { allowClear: true, placeholder: '系列名称' },
      dependencies: {
        show: (values: Record<string, any>) =>
          Number(values?.series_type) === 2,
        triggerFields: ['series_type'],
      },
      fieldName: 'series_name',
      label: '系列名称',
      rules: 'required',
    },
    {
      component: 'ApiSelect',
      componentProps: createCategoryApiSelectProps(
        1,
        themeNameKw,
        onThemeSearch,
      ),
      fieldName: 'theme_id',
      label: '所属主题',
      rules: 'selectRequired',
    },
    {
      component: 'ApiSelect',
      componentProps: createCategoryApiSelectProps(
        2,
        settingNameKw,
        onSettingSearch,
      ),
      fieldName: 'setting_id',
      label: '设定',
      rules: 'selectRequired',
    },
    {
      component: 'ApiSelect',
      componentProps: createCategoryApiSelectProps(3, bgNameKw, onBgSearch),
      fieldName: 'background_id',
      label: '背景',
      rules: 'selectRequired',
    },
    {
      component: 'InputNumber',
      componentProps: { class: 'w-full', min: 0, placeholder: '用户 ID' },
      fieldName: 'user_id',
      label: '用户 ID',
      rules: 'required',
    },
    {
      component: 'RadioGroup',
      componentProps: {
        options: [
          { label: '推广中', value: 1 },
          { label: '未推广', value: 2 },
          { label: '其他', value: 3 },
        ],
      },
      defaultValue: 2,
      fieldName: 'spread_status',
      label: '推广状态',
      rules: 'required',
    },
  ],
  showDefaultActions: false,
  wrapperClass: 'grid-cols-1',
});

const [Modal, modalApi] = useVbenModal({
  draggable: true,
  onCancel() {
    data.value.reload?.();
    modalApi.close();
  },
  onConfirm: async () => {
    const isValid = await validate();
    if (!isValid.valid) return;
    const v = (await getValues()) as Record<string, any>;
    const source = Number(data.value.platformType ?? '1');
    const coverColor = extractRgbValues(
      typeof v.cover_color === 'string' ? v.cover_color : '',
    );
    const body: Record<string, any> = {
      anime_status: Number(v.anime_status),
      anime_type: Number(v.anime_type),
      background_id: Number(v.background_id),
      cover: v.cover,
      cover_color: coverColor,
      desc: v.desc,
      name: v.name,
      serial_status: Number(v.serial_status),
      series_name: v.series_name ?? '',
      series_type: Number(v.series_type),
      setting_id: Number(v.setting_id),
      source,
      spread_status: Number(v.spread_status),
      theme_id: Number(v.theme_id),
      user_id: Number(v.user_id),
    };
    if (Number(v.anime_status) === 3 && v.publish_time) {
      body.publish_time = v.publish_time;
    }
    if (
      v.parent_anime_id !== null &&
      v.parent_anime_id !== undefined &&
      v.parent_anime_id !== ''
    ) {
      body.parent_anime_id = Number(v.parent_anime_id);
    }
    try {
      await (data.value.isUpdate && data.value.row?.id
        ? updateComedyAnimeApi({
            ...body,
            id: data.value.row.id,
          } as any)
        : createComedyAnimeApi(body as any));
      message.success('操作成功');
      modalApi.close();
    } catch (error) {
      console.error(error);
    } finally {
      data.value.reload?.();
    }
  },
  onOpenChange: async (isOpen: boolean) => {
    if (isOpen) {
      themeNameKw.value = undefined;
      settingNameKw.value = undefined;
      bgNameKw.value = undefined;
      parentAnimeNameKw.value = undefined;
      const init = modalApi.getData<typeof data.value>();
      data.value = init ?? {};
      if (init?.isUpdate && init.row) {
        const r = init.row;
        setValues({
          ...r,
          cover_color: extractRgbValues(r.cover_color ?? ''),
          /** 接口可能返回 0，与表单「未推广」选项 value: 2 对齐 */
          spread_status: r.spread_status === 0 ? 2 : r.spread_status,
        });
      } else {
        setValues({});
      }
    }
  },
});

const titleMap = computed(() =>
  data.value.isUpdate ? '编辑漫剧' : '创建漫剧',
);

/** 表单里存 r,g,b；取色器组件只吃 rgb() 字符串 */
function coverColorForPicker(model: unknown) {
  const s = typeof model === 'string' ? model : '';
  return formatRgbString(extractRgbValues(s));
}

function updatePureColor(newColor: string) {
  setValues({ cover_color: extractRgbValues(newColor) });
}
</script>

<template>
  <Modal destroy-on-close :title="titleMap" class="w-[720px]">
    <BaseForm class="mt-2 overflow-y-auto">
      <template #cover_color="slotProps">
        <color-picker
          :pure-color="coverColorForPicker(slotProps.modelValue)"
          picker-type="chrome"
          format="rgb"
          :debounce="200"
          @update:pure-color="updatePureColor"
        />
      </template>
    </BaseForm>
  </Modal>
</template>
