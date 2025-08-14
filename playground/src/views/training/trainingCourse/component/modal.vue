<script lang="ts" setup>
import { computed, h, markRaw, ref } from 'vue';

import { useVbenModal } from '@vben/common-ui';

import { message, Spin } from 'ant-design-vue';
import dayjs, { Dayjs } from 'dayjs';

import { useVbenForm } from '#/adapter/form';
import {
  createTrainingCourseApi,
  getTrainingGroupListApi,
  updateTrainingCourseApi,
} from '#/api';
import { formatNumber } from '#/views/common/format';
import UploadImage from '#/views/common/upload/uploadImage.vue';

const data = ref<any>({});
const fetching = ref(false);
const fileList = computed(() => {
  const { row } = data.value;
  return row?.cover ? [{ url: row?.cover }] : [];
});
const headerCoverList = computed(() => {
  const { row } = data.value;
  return row?.header_cover ? [{ url: row?.header_cover }] : [];
});
const remarkCoverList = computed(() => {
  const { row } = data.value;
  return row?.remark_cover ? [{ url: row?.remark_cover }] : [];
});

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
      fieldName: 'title',
      label: '课程名称',
      rules: 'required',
    },
    {
      component: markRaw(UploadImage),
      componentProps: {
        filed: 'cover',
        fileList,
        path: 'manage/training/course/cover',
        size: 5,
      },
      disabledOnChangeListener: false,
      fieldName: 'cover',
      label: '封面',
      rules: 'required',
    },
    {
      component: 'RadioGroup',
      componentProps: {
        options: [
          { label: '收费', value: 1 },
          { label: '免费', value: 2 },
        ],
      },
      defaultValue: 1,
      fieldName: 'sale_type',
      label: '销售类型',
      rules: 'required',
    },
    {
      component: 'InputNumber',
      componentProps: {
        addonAfter: '元',
      },
      fieldName: 'sale_price',
      label: '课程售价',
      rules: 'required',
    },
    {
      component: 'InputNumber',
      componentProps: {
        addonAfter: '元',
      },
      fieldName: 'price',
      label: '课程原价',
    },
    {
      component: 'ApiSelect',
      componentProps: () => {
        return {
          afterFetch: (data: any) => {
            return data.items.map((item: any) => ({
              label: item.title,
              value: item.id,
            }));
          },
          allowClear: true,
          api: getTrainingGroupListApi,
          notFoundContent: fetching.value ? undefined : null,
        };
      },
      fieldName: 'group_id',
      label: '分组',
      renderComponentContent: () => {
        return {
          notFoundContent: fetching.value ? h(Spin) : undefined,
        };
      },
    },
    {
      component: 'InputNumber',
      componentProps: {
        min: 0,
      },
      fieldName: 'heat_total',
      label: '热度值',
      rules: 'required',
    },
    {
      component: 'InputNumber',
      componentProps: {
        addonAfter: '人',
        min: 0,
      },
      fieldName: 'concerned_total',
      label: '感兴趣人数',
      rules: 'required',
    },
    {
      component: 'Textarea',
      fieldName: 'remark',
      label: '课程简介',
    },
    {
      component: markRaw(UploadImage),
      componentProps: {
        filed: 'header_cover',
        fileList: headerCoverList,
        path: 'manage/training/course/header_cover',
        size: 5,
      },
      disabledOnChangeListener: false,
      fieldName: 'header_cover',
      label: '详情页头图',
      rules: 'required',
    },
    {
      component: markRaw(UploadImage),
      componentProps: {
        filed: 'remark_cover',
        fileList: remarkCoverList,
        path: 'manage/training/course/remark_cover',
        size: 100,
      },
      disabledOnChangeListener: false,
      fieldName: 'remark_cover',
      label: '详情页大图',
    },
    // {
    //   component: markRaw(WangEditor),
    //   componentProps: {
    //     path: 'manage/training/course/description',
    //   },
    //   disabledOnChangeListener: false,
    //   fieldName: 'description',
    //   label: '详情内容',
    //   rules: z.string().refine((val: string) => {
    //     return val.length > 0;
    //   }, '内容不能为空'),
    // },
    {
      component: 'RadioGroup',
      componentProps: {
        options: [
          { label: '上架', value: 1 },
          { label: '下架', value: 2 },
        ],
      },
      defaultValue: 2,
      fieldName: 'status',
      label: '课程状态',
    },
    {
      component: 'RadioGroup',
      componentProps: {
        options: [
          { label: '显示', value: 1 },
          { label: '隐藏', value: 2 },
        ],
      },
      defaultValue: 1,
      fieldName: 'hidden_status',
      label: '课程显示状态',
    },
    {
      component: 'RadioGroup',
      componentProps: {
        options: [
          { label: '显示全部', value: 1 },
          { label: '仅试学', value: 2 },
          { label: '隐藏', value: 3 },
        ],
      },
      defaultValue: 1,
      fieldName: 'chapter_status',
      label: '课程目录状态',
    },
    {
      component: 'DatePicker',
      componentProps: () => {
        const currentValue = dayjs().add(1, 'hour').format('HH:mm:ss');
        return {
          disabledDate: (current: Dayjs) => {
            return current && current < dayjs().startOf('hour');
          },
          showNow: false,
          showTime: {
            defaultValue: dayjs(currentValue, 'HH:mm:ss'),
            format: 'HH:mm:ss',
          },
          valueFormat: 'YYYY-MM-DD HH:mm:ss',
        };
      },
      fieldName: 'class_start_time',
      label: '开始时间',
      rules: 'required',
    },
    {
      component: 'Input',
      fieldName: 'wechat',
      label: '课程老师',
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
      const formData = (await getValues()) as any;
      formData.sale_price = Number(formData.sale_price);
      formData.price = Number(formData.price);
      try {
        await (data.value.isUpdate
          ? updateTrainingCourseApi(formData, data.value.row?.id)
          : createTrainingCourseApi(formData));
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
          class_start_time: init.row?.class_start_time
            ? dayjs(init.row?.class_start_time)
            : undefined,
          price: formatNumber(init.row?.price, 100, 2, false),
          sale_price: formatNumber(init.row?.sale_price, 100, 2, false),
        });
      }
    }
  },
});
const titleMap = computed(() => {
  const { isUpdate } = data.value;
  return isUpdate ? '编辑课程' : '创建课程';
});
</script>
<template>
  <Modal destroy-on-close :title="titleMap" class="w-[55%]">
    <BaseForm class="mt-2" />
  </Modal>
</template>
