<script setup lang="ts">
import type { SensitiveWords as SensitiveWordsType } from '#/views/components/typing';

import { defineEmits, defineProps, onMounted, reactive, ref } from 'vue';

import { message } from 'ant-design-vue';

import TagsComponent from './tags.vue';

// 接收属性和API方法
const props = defineProps({
  // 接收API请求方法
  apis: {
    default: () => ({
      addApi: null,
      deleteApi: null,
      fetchApi: null,
    }),
    required: true,
    type: Object,
  },
  // 添加属性用于指定对象数组中要使用的键名
  displayKey: {
    default: 'tag_value',
    type: String,
  },
  // 添加属性用于指定对象数组中的唯一标识符
  idKey: {
    default: 'sensitive_words_id',
    type: String,
  },
  initialTags: {
    default: () => [],
    type: Array as () => SensitiveWordsType[],
  },
  title: {
    default: '',
    type: String,
  },
});

// 定义事件
const emit = defineEmits(['add', 'delete', 'search', 'change']);

const tags = ref<string[]>([]);
const loading = ref(false);
// 添加搜索状态保存
const searchParams = reactive({
  name: '',
});

// 获取标签列表
const fetchTags = async (params?: { name?: string }) => {
  if (!props.apis.fetchApi) {
    console.warn('未提供fetchApi方法');
    return;
  }

  loading.value = true;
  // 保存搜索参数，以便后续重用
  if (params?.name !== undefined) {
    searchParams.name = params.name;
  }

  try {
    // 确保传递空对象作为参数，而不是undefined
    const data = await props.apis.fetchApi(params || {});
    if (data?.items) {
      // 处理不同类型的数据
      if (Array.isArray(data.items)) {
        // 检查是否是字符串数组
        const isStringArray =
          data.items.length > 0 && typeof data.items[0] === 'string';

        // 直接使用数据或从对象中提取指定字段
        tags.value = isStringArray
          ? data.items
          : data.items.map((item: any) => item[props.displayKey] || '');
      }
      emit('change', tags.value);
    }
  } catch (error) {
    console.warn('获取标签列表失败:', error);
  } finally {
    loading.value = false;
  }
};

onMounted(() => {
  // 直接获取数据，不再依赖initialTags
  fetchTags();
});

// 添加标签
const handleAddTag = async (value: string) => {
  if (!props.apis.addApi) {
    console.warn('未提供addApi方法');
    return;
  }

  try {
    const addTag = await props.apis.addApi({
      [props.displayKey]: value,
    });

    if (addTag) {
      // 检查当前tags是否为字符串数组
      const isStringArray =
        tags.value.length > 0 && typeof tags.value[0] === 'string';

      if (isStringArray) {
        // 如果是字符串数组，直接添加字符串
        tags.value = [value, ...tags.value];
      } else {
        // 如果是对象数组，添加返回的对象或构造新对象
        const newTag =
          typeof addTag === 'object'
            ? addTag
            : { [props.displayKey]: value, [props.idKey]: addTag };
        tags.value = [newTag[props.displayKey], ...tags.value];
      }

      emit('change', tags.value);
      message.success('新增成功');
    } else {
      message.warning('新增失败');
    }
  } catch (error) {
    console.warn('添加标签失败:', error);
  }
};

// 删除标签
const handleDeleteTag = async (removedTag: string) => {
  if (!props.apis.deleteApi) {
    return;
  }

  try {
    const deleteResult = await props.apis.deleteApi({
      ids: removedTag, // 使用字符串作为ID
    });

    if (deleteResult) {
      tags.value = tags.value.filter((tag) => tag !== removedTag);
      emit('change', tags.value);
      message.success('删除成功');
    } else {
      message.warning('删除失败');
    }
  } catch (error) {
    console.warn('删除标签失败:', error);
  }
};

// 搜索标签
const handleSearch = (params: { name?: string }) => {
  fetchTags(params);
  // 将搜索事件传递给父组件
  emit('search', params);
};
</script>

<template>
  <div class="tag-edit-container">
    <TagsComponent
      :title="title"
      :tags="tags"
      :loading="loading"
      :search-value="searchParams.name"
      :display-key="displayKey"
      @add="handleAddTag"
      @delete="handleDeleteTag"
      @search="handleSearch"
    />
  </div>
</template>

<style scoped>
.tag-edit-container {
  width: 100%;
}
</style>
