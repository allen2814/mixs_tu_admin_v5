<script lang="ts" setup>
import { nextTick, reactive, ref, unref } from 'vue';

import { Input, Tag, Tooltip } from 'ant-design-vue';

interface DiskItem {
  code: string;
  url: string;
}

interface Props {
  defaultValue: [] | DiskItem[];
}

const { defaultValue = [] } = defineProps<Props>();

const emit = defineEmits(['blur', 'change']);

const urlInputRef = ref();
const codeInputRef = ref();
const state = reactive({
  codeValue: '',
  codeVisible: false,
  urlValue: '',
  urlVisible: false,
  items: (defaultValue as DiskItem[]) || [],
});

function handleInputConfirm() {
  const urlValue = state.urlValue.trim();
  const codeValue = state.codeValue.trim();

  if (urlValue) {
    const newItem: DiskItem = {
      code: codeValue,
      url: urlValue,
    };
    const items = [...state.items, newItem];
    Object.assign(state, {
      codeValue: '',
      codeVisible: false,
      urlValue: '',
      urlVisible: false,
      items,
    });
    emit('change', items);
  }
}

function showInput() {
  Object.assign(state, { urlVisible: true });
  nextTick(() => {
    const input = unref(urlInputRef);
    input.focus();
  });
}

function handleClose(item: DiskItem) {
  const items = state.items.filter(
    (i) => !(i.url === item.url && i.code === item.code),
  );
  state.items = items;
  emit('change', items);
}

function handleUrlBlur() {
  if (state.urlValue.trim()) {
    state.codeVisible = true;
    nextTick(() => {
      const input = unref(codeInputRef);
      input.focus();
    });
  } else {
    state.urlVisible = false;
  }
}

function handleUrlEnter() {
  if (state.urlValue.trim()) {
    state.codeVisible = true;
    nextTick(() => {
      const input = unref(codeInputRef);
      input.focus();
    });
  }
}

function handleCodeBlur() {
  handleInputConfirm();
}

function handleCodeEnter() {
  handleInputConfirm();
}
</script>
<template>
  <div class="flex w-full flex-wrap gap-2">
    <template v-for="(item, index) in state.items" :key="index">
      <Tooltip
        v-if="item.url.length > 15 || item.code.length > 10"
        :title="`地址: ${item.url}\n提取码: ${item.code || '无'}`"
      >
        <Tag
          color="#2db7f5"
          class="!mr-2 mt-1"
          :closable="true"
          @close="handleClose(item)"
        >
          <span v-if="item.url.length > 15">
            {{ `${item.url.slice(0, 15)}...` }}
          </span>
          <span v-else>{{ item.url }}</span>
          <span v-if="item.code" class="ml-1 text-xs text-gray-500">
            ({{
              item.code.length > 10
                ? `${item.code.slice(0, 10)}...`
                : item.code
            }})
          </span>
        </Tag>
      </Tooltip>
      <Tag
        v-else
        color="#2db7f5"
        class="!mr-2 mt-1"
        :closable="true"
        @close="handleClose(item)"
      >
        {{ item.url }}
        <span v-if="item.code" class="ml-1 text-xs text-gray-500">
          ({{ item.code }})
        </span>
      </Tag>
    </template>
    <div v-if="state.urlVisible" class="flex gap-1">
      <Input
        v-model:value="state.urlValue"
        ref="urlInputRef"
        placeholder="请输入网盘地址"
        size="small"
        style="width: 200px"
        @blur="handleUrlBlur"
        @keyup.enter="handleUrlEnter"
      />
      <Input
        v-if="state.codeVisible"
        v-model:value="state.codeValue"
        ref="codeInputRef"
        placeholder="请输入提取码"
        size="small"
        style="width: 120px"
        @blur="handleCodeBlur"
        @keyup.enter="handleCodeEnter"
      />
    </div>
    <Tag v-else class="site-tag-plus cursor-pointer" @click="showInput">
      + 新增
    </Tag>
  </div>
</template>
