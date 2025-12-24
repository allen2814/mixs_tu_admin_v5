<script setup lang="ts">
import { nextTick, reactive, ref, watch } from 'vue';

import {
  Button,
  Card,
  Input,
  Pagination,
  Select,
  Space,
  Tag,
} from 'ant-design-vue';

import { useVbenForm } from '#/adapter/form';

// 接收外部传入的数据和事件
const props = defineProps({
  addAccessCode: {
    default: '*',
    type: String,
  },
  addButtonText: {
    default: '+ 新增',
    type: String,
  },
  // 分页相关属性
  currentPage: {
    default: 1,
    type: Number,
  },
  deleteAccessCode: {
    default: '',
    type: String,
  },
  displayKey: {
    default: 'name',
    type: String,
  },
  loading: {
    default: false,
    type: Boolean,
  },
  pageSize: {
    default: 100,
    type: Number,
  },
  searchLabel: {
    default: '搜索',
    type: String,
  },
  searchValue: {
    default: '',
    type: String,
  },
  tags: {
    default: () => [],
    type: Array,
  },
  title: {
    default: '敏感词管理',
    type: String,
  },
  total: {
    default: 0,
    type: Number,
  },
});

const emit = defineEmits([
  'add',
  'delete',
  'search',
  'pageChange',
  'pageSizeChange',
]);

const inputRef = ref();
const state = reactive({
  inputValue: '',
  inputVisible: false,
});

const showInput = () => {
  state.inputVisible = true;
  nextTick(() => {
    inputRef.value.focus();
  });
};

const handleInputConfirm = () => {
  const inputValue = state.inputValue.trim();
  if (inputValue) {
    emit('add', inputValue);
    state.inputValue = '';
  }
  state.inputVisible = false;
};

const handleClose = (tag: any) => {
  emit('delete', typeof tag === 'object' ? tag.id : tag);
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
      label: props.searchLabel,
    },
  ],
  submitButtonOptions: {
    content: '搜索',
  },
});

async function handleSubmit() {
  const data = (await getValues()) as unknown as { name?: string };
  emit('search', data);
}

async function handleReset() {
  setValues({ name: '' });
  emit('search', {});
}

// 监听搜索值变化，更新表单
watch(
  () => props.searchValue,
  (newVal) => {
    if (newVal !== undefined) {
      setValues({ name: newVal });
    }
  },
  { immediate: true },
);

// 分页变化处理
const handlePageChange = (page: number) => {
  emit('pageChange', page);
};

// 每页数量变化处理
const handlePageSizeChange = (size: number) => {
  emit('pageSizeChange', size);
};

// 每页数量选项
const pageSizeOptions = [100, 300, 500, 1000];
</script>

<template>
  <div class="p-2">
    <Card :title="`${title || '总：'}（${props.total}）`" :loading="loading">
      <div class="w-1/3">
        <QueryForm />
      </div>
      <div
        style="
          display: flex;
          gap: 12px;
          align-items: center;
          margin-bottom: 10px;
        "
      >
        <span>每页显示：</span>
        <Select
          :value="pageSize"
          :options="
            pageSizeOptions.map((size) => ({
              label: size.toString(),
              value: size,
            }))
          "
          style="width: 100px"
          @change="(value) => handlePageSizeChange(value as number)"
        />
        <Pagination
          :current="currentPage"
          :page-size="pageSize"
          :total="total"
          :show-size-changer="false"
          :show-total="(total: number) => `共 ${total} 条`"
          simple
          @change="handlePageChange"
        />
      </div>
      <div style="margin-bottom: 10px">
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
          {{ addButtonText }}
        </Button>
      </div>
      <Space :size="[8, 16]" wrap>
        <template v-for="tag in tags as any" :key="tag">
          <Tag
            :closable="true"
            class="tagStyle"
            @close.prevent="handleClose(tag)"
          >
            {{ typeof tag === 'object' ? tag.value : tag }}
          </Tag>
        </template>
      </Space>
    </Card>
  </div>
</template>

<style lang="less" scoped>
.tagStyle {
  color: #572828;
}
</style>
