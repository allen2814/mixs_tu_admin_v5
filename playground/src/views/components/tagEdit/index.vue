<script setup lang="ts">
import type { SensitiveWords as SensitiveWordsType } from '#/views/components/typing';

import { onMounted, reactive, ref } from 'vue';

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
    default: 'id',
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
// 分页状态
const pagination = reactive({
  page: 1,
  pageSize: 100,
  total: 0,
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
    // 构建请求参数，包含分页参数
    const requestParams: { name?: string; page: number; pageSize: number } = {
      page: pagination.page,
      pageSize: pagination.pageSize,
    };
    if (params?.name) {
      requestParams.name = params.name;
    }

    // 确保传递空对象作为参数，而不是undefined
    const data = await props.apis.fetchApi(requestParams);
    const res = data?.items || data;

    // 更新总数，从 pageInfo.total 获取
    if (data?.pageInfo?.total !== undefined) {
      pagination.total = data.pageInfo.total;
    } else if (data?.total !== undefined) {
      pagination.total = data.total;
    } else if (data?.count !== undefined) {
      pagination.total = data.count;
    } else if (Array.isArray(res)) {
      pagination.total = res.length;
    }

    if (res) {
      // 处理不同类型的数据
      if (Array.isArray(res)) {
        // 检查是否是字符串数组
        const isStringArray = res.length > 0 && typeof res[0] === 'string';

        // 直接使用数据或从对象中提取指定字段
        tags.value = isStringArray
          ? res
          : res.map((item: any) => {
              return {
                id: item?.[props.idKey],
                value: item?.[props.displayKey],
              };
            });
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
      fetchTags();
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
      ids: removedTag,
    });

    if (deleteResult) {
      fetchTags();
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
  // 搜索时重置到第一页
  pagination.page = 1;
  fetchTags(params);
  // 将搜索事件传递给父组件
  emit('search', params);
};

// 分页变化处理
const handlePageChange = (page: number) => {
  pagination.page = page;
  fetchTags();
};

// 每页数量变化处理
const handlePageSizeChange = (size: number) => {
  pagination.pageSize = size;
  pagination.page = 1; // 改变每页数量时重置到第一页
  fetchTags();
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
      :current-page="pagination.page"
      :page-size="pagination.pageSize"
      :total="pagination.total"
      @add="handleAddTag"
      @delete="handleDeleteTag"
      @search="handleSearch"
      @page-change="handlePageChange"
      @page-size-change="handlePageSizeChange"
    />
  </div>
</template>

<style scoped>
.tag-edit-container {
  width: 100%;
}
</style>
