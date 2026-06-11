<script lang="ts" setup>
import type { Dayjs } from 'dayjs';
import dayjs from 'dayjs';

import type { AlbumFormData } from '../typings';

import type { BaseSelectMap } from '#/views/common/typings';

import { computed, markRaw, ref } from 'vue';

import { useVbenModal, z } from '@vben/common-ui';

import { message } from 'ant-design-vue';

import { useVbenForm } from '#/adapter/form';
import { createAlbumApi, getAlbumSortListApi, getCoverColorApi, updateAlbumApi, } from '#/api';
import { extractRgbValues, formatRgbString, } from '#/views/common/colorpicker/utils';
import TagsFields from '#/views/common/tag/modules/tagsFields.vue';
import UploadImage from '#/views/common/upload/uploadImage.vue';

import CronTwoFields from '../modules/cronTwoFields.vue';
import SeriesTwoFields from '../modules/seriesTwoFields.vue';

const data = ref<any>({});
const fileList = computed(() => {
  const { row } = data.value;
  return row?.info?.cover ? [{ url: row?.info?.cover }] : [];
});
const tags = computed(() => {
  const { isUpdate, row } = data.value;
  if (!isUpdate) return [];
  return row?.info?.tags ? row?.info?.tags.split(',') : [];
});

const [BaseForm, { getValues, setValues, validate }] = useVbenForm({
  commonConfig: {
    componentProps: {
      class: 'w-4/5',
    },
  },
  fieldMappingTime: [
    ['series', ['series_parent', 'series_alias'], null],
    ['cron', ['cron_rule_date', 'cron_rule_time'], null],
  ],
  layout: 'horizontal',
  schema: [
    {
      component: 'Input',
      componentProps: {
        allowClear: true,
        disabled: true,
      },
      fieldName: 'name',
      label: '剧集名',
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
            const rgbColor = formatRgbString(color.rgb);
            setValues({
              cover: res,
              cover_color: rgbColor,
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
      label: '颜色',
      rules: 'required',
    },
    {
      component: 'Input',
      componentProps: {
        allowClear: true,
      },
      fieldName: 'alias',
      label: '别名',
    },
    {
      component: 'RadioGroup',
      componentProps: {
        options: [
          { label: '否', value: 2 },
          { label: '是', value: 1 },
        ],
      },
      defaultValue: 2,
      fieldName: 'play_status',
      label: '待开播',
      rules: 'required',
    },
    {
      component: 'RadioGroup',
      componentProps: {
        options: [
          { label: '准确', value: 1 },
          { label: '模糊', value: 2 },
          { label: '无', value: 3 },
        ],
      },
      defaultValue: 1,
      dependencies: {
        show: (e: Partial<AlbumFormData>) => {
          return e.play_status === 1;
        },
        triggerFields: ['play_status'],
      },
      fieldName: 'date_type',
      label: '开播时间类型',
      rules: 'required',
    },
    {
      component: 'DatePicker',
      componentProps: {
        valueFormat: 'YYYY-MM-DD',
      },
      dependencies: {
        show: (e: Partial<AlbumFormData>) => {
          return e.play_status === 1 && e.date_type === 1;
        },
        triggerFields: ['play_status', 'date_type'],
      },
      fieldName: 'play_time',
      label: '准确开播时间',
      rules: 'required',
    },
    {
      component: 'DatePicker',
      componentProps: {
        showTime: true,
        valueFormat: 'YYYY-MM-DD HH:mm:ss',
      },
      dependencies: {
        show: (e: Partial<AlbumFormData>) => {
          return e.play_status === 1 && e.date_type !== 3;
        },
        triggerFields: ['play_status', 'date_type'],
      },
      fieldName: 'close_time',
      label: '新剧预约移除时间',
      rules: 'required',
    },
    {
      component: 'DatePicker',
      componentProps: {
        picker: 'month',
        valueFormat: 'YYYY-MM',
      },
      dependencies: {
        show: (e: Partial<AlbumFormData>) => {
          return e.play_status === 1 && e.date_type === 2;
        },
        triggerFields: ['play_status', 'date_type'],
      },
      fieldName: 'play_time',
      label: '模糊开播时间',
      rules: 'required',
    },
    {
      component: 'RadioGroup',
      componentProps: {
        options: [
          { label: '连载中', value: 2 },
          { label: '已完结', value: 1 },
        ],
      },
      defaultValue: 1,
      fieldName: 'status',
      label: '剧集状态',
      rules: 'required',
    },
    {
      component: 'RadioGroup',
      componentProps: {
        options: [
          { label: '全一季', value: 1 },
          { label: '全一期', value: 2 },
          { label: '连续季', value: 3 },
          { label: '全一季多季', value: 4 },
          { label: '剧场版', value: 5 },
        ],
      },
      defaultValue: 1,
      fieldName: 'series_type',
      label: '系列类型',
      rules: 'required',
    },
    {
      component: 'RadioGroup',
      componentProps: {
        options: [
          { label: '上季', value: 1 },
          { label: '下季', value: 2 },
        ],
      },
      dependencies: {
        show: (e: Partial<AlbumFormData>) => {
          return e.series_type === 4;
        },
        triggerFields: ['series_type'],
      },
      fieldName: 'series_alias_type',
      label: '多季类型',
      rules: 'required',
    },
    {
      component: markRaw(SeriesTwoFields),
      defaultValue: [undefined, ''],
      dependencies: {
        show: (e: Partial<AlbumFormData>) => {
          return e.series_type === 3;
        },
        triggerFields: ['series_type'],
      },
      disabledOnChangeListener: false,
      fieldName: 'series',
      label: '关联剧集',
      rules: z.tuple([
        z.number().optional(),
        z
          .string({
            required_error: '请输入季数',
          })
          .min(1, '请输入季数'),
      ]),
    },
    {
      component: markRaw(CronTwoFields),
      defaultValue: [undefined, undefined],
      dependencies: {
        show: (e: Partial<AlbumFormData>) => {
          return e.status === 2 && e.series_type !== 2;
        },
        triggerFields: ['status', 'series_type'],
      },
      disabledOnChangeListener: false,
      fieldName: 'cron',
      label: '更新时间',
      rules: z.tuple([
        z.string({
          required_error: '请选择更新周期',
        }),
        z.string({
          required_error: '请选择更新时间',
        }),
      ]),
    },
    {
      component: 'DatePicker',
      componentProps: () => {
        const currentValue = dayjs().add(1, 'hour').format('HH:mm');
        return {
          class: 'w-[180px]',
          disabledDate: (current: Dayjs | null) => {
            if (!current) return false;
            return current.isBefore(dayjs());
          },
          showNow: false,
          showTime: {
            defaultValue: dayjs(currentValue, 'HH:mm'),
            format: 'HH:mm',
          },
          valueFormat: 'YYYY-MM-DD HH:mm',
        };
      },
      defaultValue: undefined,
      dependencies: {
        show: (e: Partial<AlbumFormData>) => {
          return e.status === 2 && e.series_type === 2;
        },
        triggerFields: ['status', 'series_type'],
      },
      fieldName: 'cron_date',
      help: '不可选择当下之前时间',
      label: '更新日期',
      rules: 'required',
    },
    {
      component: 'RadioGroup',
      componentProps: {
        options: [
          { label: '原创', value: 1 },
          { label: '转载', value: 2 },
        ],
      },
      defaultValue: 1,
      fieldName: 'origin',
      label: '创作类型',
      rules: 'required',
    },
    {
      component: 'RadioGroup',
      componentProps: {
        options: [
          { label: '否', value: 0 },
          { label: '是', value: 1 },
        ],
      },
      defaultValue: 0,
      fieldName: 'is_vip',
      label: 'VIP专享',
      rules: 'required',
    },
    {
      component: 'RadioGroup',
      componentProps: {
        options: [
          { label: '否', value: 0 },
          { label: '是', value: 1 },
        ],
      },
      defaultValue: 1,
      fieldName: 'is_new',
      label: '是否新品',
      rules: 'required',
    },
    {
      component: 'RadioGroup',
      componentProps: {
        options: [
          { label: '否', value: 0 },
          { label: '是', value: 1 },
        ],
      },
      defaultValue: 1,
      fieldName: 'is_exclusive',
      label: '是否独播',
      rules: 'required',
    },
    {
      component: 'RadioGroup',
      componentProps: {
        options: [
          { label: '清水', value: 1 },
          { label: '擦边', value: 2 },
          { label: '严重', value: 3 },
        ],
      },
      defaultValue: 1,
      fieldName: 'sensitivity',
      label: '敏感度',
      rules: 'required',
    },
    {
      component: 'RadioGroup',
      componentProps: {
        options: [
          { label: '否', value: 0 },
          { label: '是', value: 1 },
        ],
      },
      defaultValue: 1,
      fieldName: 'is_commercial',
      label: '是否商用',
      rules: 'required',
    },
    {
      component: 'RadioGroup',
      componentProps: {
        options: [
          { label: '待发布', value: 0 },
          { label: '上架', value: 1 },
          { label: '定时上架', value: 2 },
        ],
      },
      defaultValue: 0,
      fieldName: 'publish_status',
      label: '发布',
      rules: 'required',
    },
    {
      component: 'DatePicker',
      componentProps: {
        class: 'w-[180px]',
        showTime: true,
        valueFormat: 'YYYY-MM-DD HH:mm:ss',
      },
      dependencies: {
        show: (e: Partial<AlbumFormData>) => {
          return e.publish_status === 2;
        },
        triggerFields: ['publish_status'],
      },
      fieldName: 'publish_at',
      label: '发布时间',
    },
    {
      component: markRaw(TagsFields),
      componentProps: {
        defaultValue: tags,
      },
      disabledOnChangeListener: false,
      fieldName: 'tags',
      label: '标签',
    },
    {
      component: 'ApiSelect',
      componentProps: {
        afterFetch: (data: BaseSelectMap[] | undefined) => {
          if (!Array.isArray(data)) {
            return [];
          }
          return data.map((item: BaseSelectMap) => ({
            label: item.name,
            value: item.id,
          }));
        },
        api: getAlbumSortListApi,
      },
      fieldName: 'album_sort_id',
      label: '剧集分类',
    },
    {
      component: 'Input',
      componentProps: {
        allowClear: true,
      },
      fieldName: 'author',
      label: '原著作者',
    },
    {
      component: 'Textarea',
      componentProps: {
        allowClear: true,
        autoSize: { maxRows: 7, minRows: 4 },
        showCount: true,
      },
      fieldName: 'intro',
      label: '简介',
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
    if (isValid.valid) {
      const formData = await getValues();
      formData.tags = Array.isArray(formData.tags)
        ? formData.tags.join(',')
        : formData.tags;
      try {
        const color = extractRgbValues(formData.cover_color);
        formData.cover_color = color;
        const params = {
          album: { status: 0 },
          info: formData,
          play: {
            close_time: formData.close_time,
            date_type: formData.date_type,
            play_status: formData.play_status,
            play_time: formData.play_time,
          },
          season: {
            type: formData.series_alias_type,
          },
          ...formData,
          status: formData.publish_status,
        } as unknown as AlbumFormData;
        await (data.value.isUpdate
          ? updateAlbumApi(params, data.value.row?.album_id)
          : createAlbumApi(params));
        message.success('操作成功');
        modalApi.close();
      } catch (error) {
        console.error(error);
      } finally {
        data.value.reload?.();
      }
    }
  },
  onOpenChange: async (isOpen: boolean) => {
    if (isOpen) {
      const init = modalApi.getData<Record<string, any>>();
      data.value = init;
      const {
        cron_rule_date,
        cron_rule_time,
        info = {},
        play = {},
        series = [],
      } = init.row ?? {};
      if (init.isUpdate) {
        const color = formatRgbString(info.cover_color);
        setValues({
          ...init.row,
          ...info,
          ...play,
          cover_color: color,
          cron: cron_rule_date
            ? [cron_rule_date, cron_rule_time]
            : [undefined, undefined],
          publish_status: init.row?.status,
          series:
            series && typeof series === 'object' && series.parent_album_id
              ? [series.parent_album_id, series.alias || '']
              : [undefined, ''],
          series_alias_type: init.row?.season?.type,
        });
      }
    }
  },
});

const titleMap = computed(() => {
  const { isUpdate } = data.value;
  return isUpdate ? '编辑广播剧' : '创建广播剧';
});

const updatePureColor = (newColor: string) => {
  setValues({ cover_color: newColor });
};
</script>
<template>
  <Modal destroy-on-close :title="titleMap" class="w-[35%]">
    <BaseForm class="mt-2">
      <template #cover_color="slotProps">
        <color-picker
          v-model:pure-color="slotProps.modelValue"
          picker-type="chrome"
          format="rgb"
          :debounce="200"
          @update:pure-color="updatePureColor"
        />
      </template>
    </BaseForm>
  </Modal>
</template>
