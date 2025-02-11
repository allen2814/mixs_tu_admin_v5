<script setup lang="ts">
import { computed, ref } from 'vue';

import { useVbenForm, useVbenModal } from '@vben/common-ui';

import { message } from 'ant-design-vue';

const data = ref<any>();

const schemas = computed(() => {
  return [
    // {
    //   component: 'ApiSelect',
    //   componentProps: () => {
    //     const searchAdver = reactive({
    //       field: 'copyright_source',
    //       keyword: undefined,
    //     });
    //     return {
    //       afterFetch: (data) => {
    //         if (!data || !Array.isArray(data)) return [];
    //         const newData = data.map((item) => ({ label: item, value: item }));
    //         return newData;
    //       },
    //       api: copyrightAlbumSource,
    //       defaultActiveFirstOption: false,
    //       filterOption: false,
    //       immediate: true,
    //       mode: 'SECRET_COMBOBOX_MODE_DO_NOT_USE',
    //       onSearch: debounce((e) => {
    //         searchAdver.keyword = e;
    //       }, 500),
    //       params: searchAdver,
    //       placeholder: '请输入版权来源',
    //       showSearch: true,
    //     };
    //   },
    //   field: 'copyright_source',
    //   label: '版权来源',
    //   required: true,
    // },
    // {
    //   component: 'ApiSelect',
    //   componentProps: () => {
    //     const searchAdver = reactive({
    //       field: 'sign_type',
    //       keyword: undefined,
    //     });
    //     return {
    //       afterFetch: (data) => {
    //         if (!data || !Array.isArray(data)) return [];
    //         const newData = data.map((item) => ({ label: item, value: item }));
    //         return newData;
    //       },
    //       api: copyrightAlbumSource,
    //       filterOption: false,
    //       immediate: true,
    //       mode: 'SECRET_COMBOBOX_MODE_DO_NOT_USE',
    //       onSearch: debounce((e) => {
    //         searchAdver.keyword = e;
    //       }, 500),
    //       params: searchAdver,
    //       placeholder: '请输入签约类型',
    //       showArrow: false,
    //       showSearch: true,
    //     };
    //   },
    //   field: 'sign_type',
    //   label: '签约类型',
    //   required: true,
    // },
    {
      component: 'RangePicker',
      componentProps: {
        format: 'YYYY-MM-DD',
        valueFormat: 'YYYY-MM-DD',
      },
      fieldName: 'copyright_date',
      label: '版权周期',
      rules: 'required',
    },
    {
      component: 'InputTextArea',
      fieldName: 'remark',
      label: '备注',
    },
  ];
});

const [BaseForm, { validate }] = useVbenForm({
  commonConfig: {
    componentProps: {
      class: 'w-4/5',
    },
  },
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
      // const formData = await getValues();
      try {
        // const params = {
        //   type_id: id.value,
        //   ...formData,
        //   copyright_file: isObject(formData.copyright_file)
        //     ? (formData.copyright_file[0]?.copyright_file ??
        //       formData.copyright_file[0])
        //     : formData.copyright_file || '',
        // };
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
      // setValues({
      //   ...init.row,
      //   copyright_date: [
      //     dayjs(init.row.start_time).format('YYYY-MM-DD'),
      //     dayjs(init.row.end_time).format('YYYY-MM-DD'),
      //   ],
      // });
    }
  },
});
const titleMap = computed(() => {
  const { isUpdate, item } = data.value ?? {};
  return isUpdate ? `编辑${item?.tab}` : `创建${item?.tab}`;
});
</script>

<template>
  <Modal destroy-on-close :title="titleMap">
    <BaseForm class="mt-2" />
  </Modal>
</template>
