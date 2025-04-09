<script lang="ts" setup>
import { nextTick, reactive, ref, unref } from 'vue';

import { Input, Tag, Tooltip } from 'ant-design-vue';

interface Props {
  defaultValue: [] | string[];
}
const { defaultValue = [] } = defineProps<Props>();

const emit = defineEmits(['blur', 'change']);

const inputRef = ref();
const state = reactive({
  inputValue: '',
  inputVisible: false,
  tags: defaultValue as string[],
});

function handleInputConfirm() {
  const inputValue = state.inputValue;
  // 确保 state.tags 是一个数组
  if (!Array.isArray(state.tags)) {
    state.tags = [];
  }
  let tags = state.tags;
  if (inputValue && !tags.includes(inputValue)) {
    tags = [...tags, inputValue];
  }
  Object.assign(state, { inputValue: '', inputVisible: false, tags });
  emit('change', tags);
}

function showInput() {
  Object.assign(state, { inputVisible: true });
  nextTick(() => {
    const input = unref(inputRef);
    input.focus();
  });
}

function handleClose(removeTag: string) {
  const tags = state.tags.filter((tag) => tag !== removeTag);
  state.tags = tags;
  emit('change', tags);
}
</script>
<template>
  <div class="flex w-full gap-1">
    <template v-for="tag in state.tags" :key="tag">
      <Tooltip v-if="tag.length > 20" :title="tag">
        <Tag
          color="#2db7f5"
          class="!mr-2 mt-1"
          :closable="true"
          @close="handleClose(tag)"
        >
          {{ `${tag.slice(0, 20)}...` }}
        </Tag>
      </Tooltip>
      <Tag
        v-else
        color="#2db7f5"
        class="!mr-2 mt-1"
        :closable="true"
        @close="handleClose(tag)"
      >
        {{ tag }}
      </Tag>
    </template>
    <Input
      v-model:value="state.inputValue"
      v-if="state.inputVisible"
      ref="inputRef"
      type="text"
      size="small"
      :style="{ width: '78px' }"
      @blur="handleInputConfirm"
      @keyup.enter="handleInputConfirm"
    />
    <Tag v-else class="site-tag-plus" @click="showInput"> + 新增 </Tag>
  </div>
</template>
