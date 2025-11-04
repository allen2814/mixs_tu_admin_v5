<script setup lang="ts">
import { onMounted } from 'vue';

import { Page } from '@vben/common-ui';

import { message } from 'ant-design-vue';

import { useVbenForm } from '#/adapter/form';
import { getAppCommonDetailApi, updateAppCommonApi } from '#/api';

const [BaseForm, { getValues, setValues, validate }] = useVbenForm({
  commonConfig: {
    componentProps: {
      class: 'w-4/5',
    },
  },
  handleSubmit,
  layout: 'horizontal',
  schema: [
    {
      component: 'Textarea',
      componentProps: {
        autoSize: { maxRows: 10, minRows: 4 },
        placeholder: '允许展示的用户Id(多个用逗号分隔)',
        showCount: true,
      },
      fieldName: 'uids',
      label: '用户ID',
      rules: 'required',
    },
  ],
  wrapperClass: 'grid-cols-1',
});

// 加载详情数据
const loadDetail = async () => {
  try {
    const data = await getAppCommonDetailApi({});
    if (data) {
      setValues({
        uids: data.uids || '',
      });
    }
  } catch (error) {
    console.error('获取详情失败:', error);
  }
};

// 提交更新
async function handleSubmit() {
  const isValid = await validate();
  if (isValid.valid) {
    try {
      const formData = await getValues();
      await updateAppCommonApi(formData);
      message.success('更新成功');
      await loadDetail();
    } catch (error) {
      console.error('更新失败:', error);
      message.error('更新失败');
    }
  }
}

onMounted(() => {
  loadDetail();
});
</script>

<template>
  <div class="p-2">
    <Page auto-content-height>
      <BaseForm class="mt-2" />
    </Page>
  </div>
</template>
