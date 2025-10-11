<script setup lang="ts">
import type { CopyrightInfo, CopyrightSource } from './typings';

import { computed, markRaw, ref } from 'vue';

import { useVbenForm, useVbenModal, z } from '@vben/common-ui';

import { useDebounceFn } from '@vueuse/core';
import { message } from 'ant-design-vue';
import dayjs from 'dayjs';

import {
  copyrightAlbumSource,
  createCopyrightApi,
  updateCopyrightApi,
} from '#/api';
import { urlHash } from '#/views/common/regx';
import UploadFile from '#/views/common/upload/uploadFile.vue';

import CopyrightTwoFields from '../modules/copyrightTwoFields.vue';

const data = ref<any>();
const sign_type = ref<string>('');
const copyright_source = ref<string>('');

const fileList = computed(() => {
  const url = data.value?.row?.copyright_file;
  return data.value?.row?.copyright_file
    ? [{ name: urlHash(url).filename, url }]
    : [];
});

const update = computed(() => {
  return data.value?.isUpdate;
});

const schemas = computed(() => {
  return [
    {
      component: 'RadioGroup',
      componentProps: {
        disabled: update.value,
        options: [
          { label: '广播剧', value: 1 },
          { label: '有声书', value: 2 },
          { label: '有声剧', value: 3 },
          { label: '音乐', value: 4 },
          { label: '疗愈', value: 5 },
        ],
      },
      defaultValue: 1,
      fieldName: 'album_type',
      label: '作品类型',
      rules: 'required',
    },
    {
      component: 'Input',
      componentProps: {
        disabled: update.value,
        placeholder: '请输入作品名称',
      },
      fieldName: 'name',
      label: '作品名称',
      rules: 'required',
    },
    {
      component: 'ApiSelect',
      componentProps: () => {
        return {
          afterFetch: (data: CopyrightSource[]) => {
            if (!data || !Array.isArray(data)) return [];
            const newData = data.map((item) => ({ label: item, value: item }));
            return newData;
          },
          allowClear: true,
          api: copyrightAlbumSource,
          defaultActiveFirstOption: false,
          filterOption: false,
          immediate: true,
          mode: 'SECRET_COMBOBOX_MODE_DO_NOT_USE',
          onClear: useDebounceFn(() => {
            copyright_source.value = '';
          }, 500),
          onSearch: useDebounceFn((e: string) => {
            copyright_source.value = e;
          }, 500),
          params: {
            field: 'copyright_source',
            keyword: copyright_source.value,
          },
          placeholder: '请输入版权来源',
          showSearch: true,
        };
      },
      fieldName: 'copyright_source',
      label: '版权来源',
      rules: 'required',
    },
    {
      component: 'ApiSelect',
      componentProps: () => {
        return {
          afterFetch: (data: CopyrightSource[]) => {
            if (!data || !Array.isArray(data)) return [];
            const newData = data.map((item) => ({ label: item, value: item }));
            return newData;
          },
          allowClear: true,
          api: copyrightAlbumSource,
          filterOption: false,
          immediate: true,
          mode: 'SECRET_COMBOBOX_MODE_DO_NOT_USE',
          onClear: useDebounceFn(() => {
            sign_type.value = '';
          }, 500),
          onSearch: useDebounceFn((value: string) => {
            sign_type.value = value;
          }, 500),
          params: {
            field: 'sign_type',
            keyword: sign_type.value,
          },
          placeholder: '请输入签约类型',
          showArrow: false,
          showSearch: true,
        };
      },
      fieldName: 'sign_type',
      label: '签约类型',
      rules: 'required',
    },
    {
      component: 'RadioGroup',
      componentProps: {
        options: [
          { label: '年限制', value: '1' },
          { label: '无限制', value: '0' },
        ],
      },
      defaultValue: '1',
      fieldName: 'contract_desc',
      label: '合约说明',
    },
    {
      component: 'CheckboxGroup',
      componentProps: {
        options: [
          { label: '端内平台', value: '1' },
          { label: '端外平台', value: '2' },
          { label: '端原生平台', value: '3' },
        ],
      },
      defaultValue: [],
      fieldName: 'platform',
      label: '授权平台',
    },
    {
      component: 'DatePicker',
      componentProps: {
        valueFormat: 'YYYY-MM-DD',
      },
      fieldName: 'start_time',
      label: '开始时间',
      rules: 'required',
    },
    {
      component: markRaw(CopyrightTwoFields),
      dependencies: {
        show(values: any) {
          return values.contract_desc === '1';
        },
        triggerFields: ['contract_desc'],
      },
      disabledOnChangeListener: false,
      fieldName: 'period',
      label: '版权周期',
      rules: z.tuple([
        z.number({
          required_error: '请输入年',
        }),
        z.number({
          required_error: '请输入月',
        }),
      ]),
    },
    {
      component: markRaw(UploadFile),
      componentProps: {
        accept: ['.png', '.jpg', '.jpeg', '.pdf'],
        filed: 'copyright_file',
        fileList,
        isUpdate: update,
        path: 'manage/copyright/file',
        size: 5,
      },
      disabledOnChangeListener: false,
      fieldName: 'copyright_file',
      formItemClass: 'col-span-1',
      label: '版权文件',
    },
    {
      component: 'Textarea',
      componentProps: {
        autoSize: { maxRows: 10, minRows: 3 },
        maxlength: 500,
        showCount: true,
      },
      fieldName: 'remark',
      label: '备注',
    },
  ];
});

const [BaseForm, { getValues, setValues, validate }] = useVbenForm({
  commonConfig: {
    componentProps: {
      class: 'w-4/5',
    },
  },
  fieldMappingTime: [['period', ['period_year', 'period_month'], null]],
  layout: 'horizontal',
  schema: schemas as any,
  showDefaultActions: false,
  wrapperClass: 'grid-cols-1',
});
const [Modal, modalApi] = useVbenModal({
  draggable: true,
  onConfirm: async () => {
    const isValid = await validate();
    if (isValid.valid) {
      const formData = await getValues();
      try {
        const params = {
          type: data.value.type,
          ...formData,
          copyright_file:
            formData.copyright_file === ''
              ? undefined
              : formData.copyright_file,
          period_month:
            formData.contract_desc === '1' ? formData.period_month : 11,
          period_year:
            formData.contract_desc === '1' ? formData.period_year : 100,
        } as CopyrightInfo;
        await (data.value.isUpdate
          ? updateCopyrightApi(
              params,
              data.value.updateUrl,
              data.value.row?.type_id,
            )
          : createCopyrightApi(params, data.value.createUrl));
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
      if (init.isUpdate) {
        setValues({
          ...init.row,
          contract_desc: init.row?.period_year === 100 ? '0' : '1',
          period: init.row?.period_year
            ? [init.row.period_year, init.row.period_month]
            : [undefined, undefined],
          platform: (() => {
            if (Array.isArray(init.row?.platform)) {
              return init.row.platform;
            }
            if (init.row?.platform) {
              return [init.row.platform];
            }
            return [];
          })(),
          start_time: init.row?.start_time
            ? dayjs(init.row.start_time).format('YYYY-MM-DD')
            : '',
        });
      }
    }
  },
});
</script>

<template>
  <Modal destroy-on-close title="版权信息填写" class="w-1/3">
    <BaseForm class="mt-2" />
  </Modal>
</template>
