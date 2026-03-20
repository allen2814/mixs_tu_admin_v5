<script lang="ts" setup>
import type { PopconfirmFormData } from '../typings';

import { computed, ref } from 'vue';

import { useVbenModal } from '@vben/common-ui';

import { message } from 'ant-design-vue';

import { useVbenForm } from '#/adapter/form';
import { createAppPopconfirmApi, updateAppPopconfirmApi } from '#/api';
import UploadImage from '#/views/common/upload/uploadImage.vue';

import { PublishPosition } from '../typings';

/** 图片不放进 Vben 字段里，避免 ant Upload / 表单 onChange 把数组冲成单项 */
function normalizeImageList(v: unknown): string[] {
  if (!Array.isArray(v)) {
    return [];
  }
  if (Array.isArray(v)) {
    return v.filter((u) => typeof u === 'string' && u);
  }
  if (typeof v === 'string') {
    return v ? [v] : [];
  }
  return [];
}

const data = ref<Record<string, any>>({});

const popupImageUrls = ref<string[]>([]);

const formShared = {
  commonConfig: {
    componentProps: {
      class: 'w-4/5',
    },
  },
  layout: 'horizontal' as const,
  showDefaultActions: false,
  wrapperClass: 'grid-cols-1',
};

const [TitleForm, titleFormApi] = useVbenForm({
  ...formShared,
  schema: [
    {
      component: 'Input',
      fieldName: 'title',
      label: '弹窗名称',
      rules: 'required',
    },
  ],
});

const [RestForm, restFormApi] = useVbenForm({
  ...formShared,
  schema: [
    {
      component: 'Select',
      componentProps: {
        options: [
          { label: '底部', value: PublishPosition.Bottom },
          { label: '居中', value: PublishPosition.Center },
        ],
      },
      fieldName: 'publish_position',
      label: '弹出位置',
      rules: 'required',
    },
    {
      component: 'InputNumber',
      componentProps: { min: 0 },
      defaultValue: 0,
      fieldName: 'duration',
      label: '弹出间隔(秒)',
      rules: 'required',
    },
    {
      component: 'InputNumber',
      componentProps: { min: 0 },
      defaultValue: 1,
      fieldName: 'limit',
      label: '单日弹出次数上限',
      rules: 'required',
    },
    {
      component: 'RadioGroup',
      componentProps: {
        options: [
          { label: 'Android', value: 1 },
          { label: 'iOS', value: 2 },
          { label: '全部', value: 3 },
        ],
      },
      defaultValue: 1,
      fieldName: 'platform',
      label: '手机系统',
      rules: 'required',
    },
    {
      component: 'Input',
      fieldName: 'show_route',
      label: '展示路由',
      rules: 'required',
    },
    {
      component: 'Input',
      fieldName: 'redirect_route',
      label: '跳转路由',
      rules: 'required',
    },
    {
      component: 'Select',
      componentProps: {
        options: [
          { label: '只弹新用户', value: 1 },
          { label: '排除新用户', value: 2 },
          { label: '全部用户', value: 3 },
        ],
      },
      fieldName: 'user_select',
      label: '用户筛选',
      rules: 'required',
    },
    {
      component: 'Input',
      componentProps: {
        placeholder: '1=剧集VIP,2=小说VIP,3=SVIP，多选英文逗号分割',
      },
      fieldName: 'vip_exclude',
      label: '排除VIP用户群',
    },
    {
      component: 'RadioGroup',
      componentProps: {
        options: [
          { label: '启用', value: 1 },
          { label: '禁用', value: 2 },
        ],
      },
      defaultValue: 1,
      fieldName: 'status',
      label: '状态',
      rules: 'required',
    },
  ],
});

const [Modal, modalApi] = useVbenModal({
  draggable: true,
  onCancel() {
    data.value.reload?.();
    modalApi.close();
  },
  onConfirm: async () => {
    const [titleValid, restValid] = await Promise.all([
      titleFormApi.validate(),
      restFormApi.validate(),
    ]);
    if (!titleValid.valid || !restValid.valid) {
      return;
    }
    if (popupImageUrls.value.length === 0) {
      message.warning('请至少上传一张图片');
      return;
    }
    const formData = {
      ...(await titleFormApi.getValues()),
      ...(await restFormApi.getValues()),
      image: [...popupImageUrls.value],
    } as PopconfirmFormData;
    try {
      await (data.value.isUpdate
        ? updateAppPopconfirmApi(formData, data.value.row?.id)
        : createAppPopconfirmApi(formData));
      message.success('操作成功');
      modalApi.close();
    } catch (error) {
      console.error(error);
    } finally {
      data.value.reload?.();
    }
  },
  onOpenChange: async (isOpen: boolean) => {
    if (!isOpen) {
      return;
    }
    const init = modalApi.getData<Record<string, any>>();
    data.value = init;
    if (init.isUpdate && init.row) {
      const r = init.row;
      await titleFormApi.setValues({ title: r.title ?? '' });
      popupImageUrls.value = normalizeImageList(r.image);
      await restFormApi.setValues({
        duration: r.duration,
        limit: r.limit,
        platform: r.platform,
        publish_position: r.publish_position,
        redirect_route: r.redirect_route ?? '',
        show_route: r.show_route ?? '',
        status: r.status,
        user_select: r.user_select,
        vip_exclude: r.vip_exclude ?? '',
      });
    } else {
      popupImageUrls.value = [];
      await titleFormApi.resetForm();
      await restFormApi.resetForm();
    }
  },
});

const titleMap = computed(() => {
  const { isUpdate } = data.value;
  return isUpdate ? '编辑弹窗' : '新增弹窗';
});
</script>
<template>
  <Modal destroy-on-close :title="titleMap" class="w-1/3">
    <div class="mt-2 space-y-4">
      <TitleForm />
      <div class="flex flex-row items-start gap-2">
        <span
          class="text-foreground inline-block w-[100px] flex-shrink-0 pt-1 text-right text-sm leading-8"
        >
          <span class="text-destructive">*</span>
          图片地址
        </span>
        <div class="min-w-0 flex-1">
          <UploadImage
            v-model:image-urls="popupImageUrls"
            :max-count="9"
            path="manage/app/popconfirm"
            use-multi-image-urls
            :size="5"
            title="弹窗图片（最多9张）"
          />
        </div>
      </div>
      <RestForm />
    </div>
  </Modal>
</template>
