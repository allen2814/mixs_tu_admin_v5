<script setup lang="ts">
import type { AppSensitiveFormData } from './typings';

import { nextTick, onMounted, reactive, ref } from 'vue';

import { useAccess } from '@vben/access';

import { Button, Card, Input, message, Space, Tag } from 'ant-design-vue';

import { useVbenForm } from '#/adapter/form';
import {
  createAppSensitiveApi,
  deleteAppSensitiveApi,
  getAppSensitiveListApi,
} from '#/api';

const inputRef = ref();
const loading = ref(true);
const state = reactive({
  inputValue: '',
  inputVisible: false,
  tags: [{ name: '', sensitive_words_id: 0 }],
});
const fetch = async (params?: { name?: string }) => {
  const data = await getAppSensitiveListApi(params);
  if (data?.items) {
    loading.value = false;
    state.tags = data?.items;
  }
};
onMounted(async () => {
  fetch();
});
const handleClose = async (removedTag: {
  name: string;
  sensitive_words_id: number;
}) => {
  const deleteTag = await deleteAppSensitiveApi({
    ids: removedTag.sensitive_words_id,
  });
  if (deleteTag) {
    const tags = state.tags.filter(
      (tag: { name: string; sensitive_words_id: number }) =>
        tag.sensitive_words_id !== removedTag?.sensitive_words_id,
    );
    state.tags = tags;
    message.success('删除成功');
    return;
  }
  message.warning('删除失败');
};

const showInput = () => {
  state.inputVisible = true;
  nextTick(() => {
    inputRef.value.focus();
  });
};
const handleInputConfirm = async () => {
  const inputValue = state.inputValue;
  let tags = state.tags;
  if (inputValue) {
    const addTag = await createAppSensitiveApi({
      name: inputValue,
    });
    if (addTag) {
      tags = [addTag, ...tags];
      Object.assign(state, {
        inputValue: '',
        inputVisible: false,
        tags,
      });
      message.success('新增成功');
      return;
    }
    message.warning('新增失败');
  }
};

const [QueryForm, { getValues, setValues }] = useVbenForm({
  commonConfig: {
    componentProps: {
      class: 'w-full',
    },
  },
  handleReset,
  handleSubmit,
  layout: 'horizontal',
  schema: [
    {
      component: 'Input',
      componentProps: {
        allowClear: true,
      },
      fieldName: 'name',
      label: '敏感词搜索',
    },
  ],
  wrapperClass: 'grid-cols-1',
});

async function handleSubmit() {
  const data = (await getValues()) as unknown as AppSensitiveFormData;
  fetch(data);
}
async function handleReset() {
  setValues({ name: '' });
  fetch();
}
const { hasAccessByCodes } = useAccess();
</script>

<template>
  <div class="p-2">
    <Card :title="`敏感词管理（${state.tags?.length}）`" :loading="loading">
      <div class="w-1/3">
        <QueryForm />
      </div>
      <div style="margin-bottom: 10px" v-access:code="['app:sensitive:save']">
        <Input
          v-if="state.inputVisible"
          ref="inputRef"
          v-model:value="state.inputValue"
          type="text"
          :style="{ maxWidth: '200px' }"
          @blur="handleInputConfirm"
          @keyup.enter="handleInputConfirm"
        />
        <Button
          v-else
          type="primary"
          ghost
          style="font-size: 14px"
          @click="showInput"
        >
          + 新增敏感词
        </Button>
      </div>
      <Space :size="[8, 16]" wrap>
        <template v-for="item in state.tags" :key="item.sensitive_words_id">
          <Tag
            :closable="hasAccessByCodes(['AC_100030'])"
            class="tagStyle"
            @close.prevent="handleClose(item)"
          >
            {{ item.name }}
          </Tag>
        </template>
      </Space>
    </Card>
  </div>
</template>

<style lang="less" scoped>
.tagStyle {
  color: #cd201f;
}
</style>
