<script setup lang="ts">
import type { ItemType } from 'ant-design-vue';

import { computed, onMounted, reactive, ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';

import { useVbenModal } from '@vben/common-ui';
import { ChevronLeft, RotateCw } from '@vben/icons';

import { useClipboard } from '@vueuse/core';
import {
  Button,
  Card,
  Input,
  Menu,
  message,
  Modal,
  Popconfirm,
  Tag,
  Tour,
} from 'ant-design-vue';

import {
  storyMenuDeleteApi,
  storyMenuDetailApi,
  storyMenuFormatApi,
  storyMenuListApi,
  storyMenuUpdateApi,
} from '#/api';
import Banner from '#/views/components/banner.vue';

import BatchUploadExtraModal from './component/batchUploadModal.vue';
import ExtraModal from './component/menuModal.vue';
import ReviewExtraModal from './component/reviewModal.vue';
import DetailHeader from './detailHeader.vue';

interface StoryMenuItem {
  content: string;
  id: number;
  is_free?: number;
  title: string;
  url?: string;
  words?: any;
}

type CustomItemType = ItemType & {
  id: number;
  is_free?: number;
  key: string;
  review?: number;
  status?: number;
  title?: string;
};

const { copy } = useClipboard({ legacy: true });

const router = useRouter();
const route = useRoute();

// 获取 platformType，从路由参数中获取
const platformType = computed(() => (route.query.platformType as string) || '');

// 目录分页信息
const pageInfo = reactive({
  currentPage: 1,
  total: 0,
  totalPage: 1,
});

// 目录数据
const menuState = reactive({
  content: '',
  is_free: 0,
  menuList: [] as StoryMenuItem[],
  selectedKeys: [] as string[],
  title: '',
  words: 0,
});

// 详情数据
const detailState = ref();

// 请求目录的loading
const menuLoading = ref(false);
// 加载更多的loading
const loadMoreLoading = ref(false);

// 请求详情数据的loading
const detailLoading = ref(false);

// 编辑状态管理
const editState = reactive({
  editContent: '',
  isEditing: false,
});

const tourOpen = ref(false);
// 添加一个标记来跟踪是否已经初始化过
const isInitialized = ref(false);

// 目录计算属性
const menuItems = computed<CustomItemType[]>(() =>
  menuState.menuList.map((item) => ({
    ...item,
    key: String(item.id) as string,
    title: item.title,
  })),
);

const handleBack = () => {
  if (window.history.length > 1) {
    router.back();
    return;
  }
  router.push({ path: '/story/story' });
};

const PAGE_SIZE = 10;

const runInit = async () => {
  try {
    menuLoading.value = true;
    const res = await storyMenuListApi(
      route.query.user_story_id as number | string,
      { page: 1, pageSize: PAGE_SIZE },
    );
    const items = res?.items ?? [];
    const info = res?.pageInfo;

    if (!res || items.length === 0) {
      tourOpen.value = true;
      menuState.menuList = [];
      menuState.selectedKeys = [];
      menuState.content = '';
      menuState.title = '';
      menuState.words = 0;
      menuState.is_free = 0;
      if (info) {
        pageInfo.total = info.total;
        pageInfo.currentPage = info.currentPage;
        pageInfo.totalPage = info.totalPage;
      }
      return;
    }

    menuState.menuList = items;
    if (info) {
      pageInfo.total = info.total;
      pageInfo.currentPage = info.currentPage;
      pageInfo.totalPage = info.totalPage;
    }

    // 只在首次加载时自动选择第一项
    if (!isInitialized.value) {
      const firstItem = items[0];
      menuState.selectedKeys = [String(firstItem.id)];
      menuState.content = firstItem.content;
      menuState.title = firstItem.title;
      menuState.words = firstItem.words;
      menuState.is_free = firstItem.is_free || 0;
      isInitialized.value = true;
    }
  } catch (error) {
    console.error('操作失败', error);
  } finally {
    menuLoading.value = false;
  }
};

/** 加载更多章节（追加，不清空已有数据） */
const loadMore = async () => {
  if (loadMoreLoading.value || pageInfo.currentPage >= pageInfo.totalPage) {
    return;
  }
  try {
    loadMoreLoading.value = true;
    const nextPage = pageInfo.currentPage + 1;
    const res = await storyMenuListApi(
      route.query.user_story_id as number | string,
      { page: nextPage, pageSize: PAGE_SIZE },
    );
    const items = res?.items ?? [];
    const info = res?.pageInfo;
    if (items.length > 0) {
      menuState.menuList.push(...items);
    }
    if (info) {
      pageInfo.total = info.total;
      pageInfo.currentPage = info.currentPage;
      pageInfo.totalPage = info.totalPage;
    }
  } catch (error) {
    console.error('加载更多失败', error);
  } finally {
    loadMoreLoading.value = false;
  }
};

/** 是否还有更多 */
const hasMore = computed(
  () => pageInfo.currentPage < pageInfo.totalPage && pageInfo.totalPage > 1,
);
const runDetail = async () => {
  try {
    detailLoading.value = true;
    const res = await storyMenuDetailApi(
      route.query.user_story_id as number | string,
    );
    if (!res) return;
    detailState.value = res;
  } catch (error) {
    console.error('操作失败', error);
  } finally {
    detailLoading.value = false;
  }
};

const runRefresh = async () => {
  await Promise.all([runInit(), runDetail()]);
};

onMounted(async () => {
  await runRefresh();
});

// 保存内容的方法
const saveContent = async () => {
  const findItem = menuState.menuList.find(
    (item) => item.id === Number(menuState.selectedKeys[0]),
  );
  try {
    if (editState.editContent.length === 0) {
      message.error('内容不能为空');
      return;
    }
    await storyMenuUpdateApi(
      {
        ...findItem,
        content: editState.editContent,
        id: findItem?.id || 0,
        story_id: Number(route.query.user_story_id),
      },
      findItem?.id || 0,
    );
    runInit();
    // 更新当前显示的内容
    menuState.content = editState.editContent;
    // 退出编辑模式
    editState.isEditing = false;
    message.success('操作成功');
  } catch (error) {
    console.error('操作失败', error);
  }
};

// 取消编辑
const cancelEdit = () => {
  Modal.confirm({
    cancelText: '取消',
    content: '是否放弃已编辑内容？',
    okText: '确认',
    onOk: () => {
      editState.isEditing = false;
      editState.editContent = menuState.content;
    },
    title: '提示',
  });
};

// 进入编辑模式
const startEdit = () => {
  editState.editContent = menuState.content;
  editState.isEditing = true;
};

// 抽取更新内容的逻辑到单独的函数
const updateMenuContent = (key: string) => {
  const selectedItem = menuState.menuList.find(
    (item) => item.id === Number(key),
  );
  if (!selectedItem) return;

  menuState.selectedKeys = [String(selectedItem.id)];
  menuState.content = selectedItem.content;
  menuState.title = selectedItem.title;
  menuState.words = selectedItem.words;
  menuState.is_free = selectedItem.is_free || 0;
  // 重置编辑状态
  editState.editContent = selectedItem.content;
};

// 改进菜单点击处理
const clickMenu = (e: any) => {
  if (!e?.key) return;
  // 如果正在编辑，提示用户
  if (editState.isEditing) {
    Modal.confirm({
      cancelText: '取消',
      content: '切换章节将丢失当前编辑的内容，是否继续？',
      okText: '确认',
      // 取消时不需要做任何操作，保持原状态
      onCancel: () => {},
      onOk: () => {
        editState.isEditing = false;
        updateMenuContent(e.key);
      },
      title: '提示',
    });
    return;
  }
  updateMenuContent(e.key);
};
const [MenuModal, modalApi] = useVbenModal({
  connectedComponent: ExtraModal,
});
const openModal = (isUpdate: boolean, row: any) => {
  modalApi.setData({
    isAllowDelete: isUpdate
      ? menuState.menuList.length > 1
      : menuState.menuList.length > 0,
    isUpdate,
    reload: runInit,
    ...row,
    user_story_id: route.query.user_story_id,
  });
  modalApi.open();
};

const [BatchUploadModal, batchUploadModalApi] = useVbenModal({
  connectedComponent: BatchUploadExtraModal,
});
const handleBatchUpload = () => {
  batchUploadModalApi.setData({
    reload: runInit,
    row: {
      user_story_id: route.query.user_story_id,
    },
  });
  batchUploadModalApi.open();
};

const [ReviewModal, reviewModalApi] = useVbenModal({
  connectedComponent: ReviewExtraModal,
});
const openReviewModal = () => {
  if (menuState.selectedKeys.length === 0) {
    message.warning('请先选择要审核的章节');
    return;
  }
  const selectedId = Number(menuState.selectedKeys[0]);
  reviewModalApi.setData({
    id: selectedId,
    path: '/novel/chapter/review',
    reload: runInit,
  });
  reviewModalApi.open();
};

const menuDelete = async (ids: number) => {
  // 在删除前先确定当前选中的项目和它的索引位置
  const currentKey = menuState.selectedKeys[0];
  const currentIndex = menuItems.value.findIndex(
    (item) => item.key === currentKey,
  );

  // 保存当前目录列表的长度，用于后续判断
  const originalLength = menuItems.value.length;

  // 执行删除操作
  await storyMenuDeleteApi(ids);
  runRefresh();

  // 删除后根据条件选择新的目录
  if (originalLength <= 1) {
    // 如果原来只有一项，删除后清空选择和内容
    menuState.selectedKeys = [];
    menuState.content = '';
    menuState.title = '';
    menuState.words = 0;
    menuState.is_free = 0;
  } else if (ids === Number(currentKey)) {
    // 如果删除的是当前选中的项
    // 等待目录刷新完成
    setTimeout(() => {
      // 如果有上一个目录，选择上一个
      if (
        currentIndex > 0 &&
        menuItems.value.length > 0 &&
        menuItems.value[currentIndex - 1]
      ) {
        const prevItem = menuItems.value[currentIndex - 1];
        if (prevItem && prevItem.key) {
          updateMenuContent(prevItem.key);
        }
      }
      // 否则如果有其它目录，选择第一个
      else if (menuItems.value.length > 0 && menuItems.value[0]) {
        const firstItem = menuItems.value[0];
        if (firstItem && firstItem.key) {
          updateMenuContent(firstItem.key);
        }
      }
      // 如果都没有，清空内容
      else {
        menuState.selectedKeys = [];
        menuState.content = '';
        menuState.title = '';
        menuState.words = 0;
        menuState.is_free = 0;
      }
    }, 0);
  }

  message.success('删除成功');
};

const handleCopy = async () => {
  await copy(menuState.content);
  message.success('复制成功');
};

const handleFormat = async () => {
  const res = await storyMenuFormatApi({
    content: menuState.content,
  });
  if (!res) return;
  if (editState.isEditing) {
    editState.editContent = res.content;
  } else {
    menuState.content = res.content;
  }
  message.success('格式化成功');
};

const stepRef = ref<any[]>([]);
const steps = [
  {
    description: '点击添加按钮，创建新的目录',
    target: stepRef.value && stepRef.value[0]?.el,
    title: '创建目录',
  },
];
const handleOpen = (val: boolean): void => {
  tourOpen.value = val;
};

// 类似 renderTag 的辅助函数，返回可直接在模板中使用的对象
const renderTagMap = (
  value: number | undefined,
  textMap: { [key: string]: string },
  colorMap: { [key: string]: string },
) => {
  const valueStr = String(value ?? 0);
  return {
    color: colorMap[valueStr] || '',
    text: textMap[valueStr] || '',
  };
};
</script>

<template>
  <div class="p-2">
    <Card :loading="detailLoading">
      <template #title>
        <span class="text-xl font-semibold">
          <a
            class="mr-2 flex cursor-pointer items-center gap-2"
            @click="handleBack()"
          >
            <ChevronLeft />
            {{ detailState?.title ?? '目录' }}
          </a>
        </span>
      </template>
      <template #extra>
        <Button @click="runRefresh()">
          <div class="flex items-center gap-2">
            <RotateCw :size="16" />
            刷新
          </div>
        </Button>
      </template>
      <div class="flex h-[calc(100vh-260px)]">
        <div class="min-w-[600px] rounded-lg border border-slate-200">
          <DetailHeader
            :item="detailState"
            :menu-list="menuState.menuList"
            :total-chapters="pageInfo.total"
          />
          <Banner
            :style="{ margin: '0', marginTop: '10px' }"
            is-circle
            title="目录"
          >
            <template #extra>
              <div>
                <Button
                  class="mr-2 text-[#0891b2]"
                  type="text"
                  @click="handleBatchUpload"
                >
                  批量添加
                </Button>
                <Button
                  class="mr-2 text-[#0891b2]"
                  type="text"
                  @click="openModal(false, {})"
                >
                  添加
                </Button>
              </div>
            </template>
          </Banner>
          <MenuModal />
          <ReviewModal />
          <div
            class="menu-list-wrapper"
            style="max-height: 45%; margin-right: 20px; overflow-y: auto"
          >
            <Menu
              v-model:selected-keys="menuState.selectedKeys"
              :loading="menuLoading"
              mode="inline"
              @click="clickMenu"
            >
              <Menu.Item v-for="it in menuItems" :key="it.key">
                <div class="menu-item-container">
                  <div class="menu-item-main">
                    <span class="menu-item-title text-base font-semibold">
                      {{ it?.title }}
                    </span>
                    <span
                      v-if="it?.is_free === 2"
                      class="menu-item-fee text-sm"
                      style="color: #ea5506"
                    >
                      收费
                    </span>
                  </div>
                  <div class="menu-item-actions">
                    <div class="menu-item-tags">
                      <template
                        v-for="tag in [
                          renderTagMap(
                            it?.status,
                            { 1: '上架', 2: '下架' },
                            { 1: 'success', 2: 'error' },
                          ),
                          ...(platformType === '2'
                            ? [
                                renderTagMap(
                                  it?.review,
                                  { 1: '通过', 2: '不通过', 3: '审核中' },
                                  { 1: 'success', 2: 'error', 3: 'processing' },
                                ),
                              ]
                            : []),
                        ]"
                        :key="tag.text"
                      >
                        <Tag :color="tag.color">{{ tag.text }}</Tag>
                      </template>
                    </div>
                    <div class="menu-item-ops">
                      <Button
                        :class="{
                          'selected-item-button':
                            menuState.selectedKeys.includes(it.key),
                        }"
                        class="edit-button"
                        size="small"
                        type="link"
                        @click="openModal(true, it)"
                      >
                        编辑
                      </Button>
                      <Popconfirm
                        title="确定删除该章节吗？"
                        @confirm="menuDelete(it.id)"
                      >
                        <Button
                          :class="{
                            'selected-item-button':
                              menuState.selectedKeys.includes(it.key),
                          }"
                          class="edit-button"
                          danger
                          size="small"
                          type="link"
                        >
                          删除
                        </Button>
                      </Popconfirm>
                    </div>
                  </div>
                </div>
              </Menu.Item>
            </Menu>
            <div
              v-if="hasMore"
              class="load-more-wrap flex justify-center border-t border-slate-200 py-2"
            >
              <Button
                :loading="loadMoreLoading"
                block
                type="link"
                @click="loadMore"
              >
                {{ loadMoreLoading ? '加载中...' : '加载更多' }}
              </Button>
            </div>
          </div>
        </div>
        <BatchUploadModal />
        <Card
          class="content-card ml-2 w-full"
          style="max-height: 100%; margin-right: 20px; overflow-y: auto"
        >
          <template v-if="menuState.title" #title>
            <div class="text-lg font-medium">
              {{ menuState.title }}
              <span v-if="menuState.words" class="text-sm text-gray-500">
                {{ menuState.words }}字
              </span>
            </div>
          </template>
          <template #extra>
            <div>
              <template v-if="!editState.isEditing">
                <div class="flex items-center gap-2">
                  <Button
                    v-if="
                      menuState.selectedKeys.length > 0 && platformType === '2'
                    "
                    class="mx-4"
                    @click="openReviewModal"
                    danger
                    block
                  >
                    审核
                  </Button>
                  <Button
                    v-if="menuState.selectedKeys.length > 0"
                    class="mx-4 w-full"
                    @click="handleCopy"
                  >
                    一键复制
                  </Button>
                  <Button
                    v-if="menuState.selectedKeys.length > 0"
                    type="primary"
                    @click="startEdit"
                  >
                    {{ !menuState.content ? '编辑内容' : '修改内容' }}
                  </Button>
                </div>
              </template>
              <template v-else>
                <div class="flex items-center gap-2">
                  <Tooltip title="点击可将内容自动调整为标准化格式">
                    <Button v-if="editState.isEditing" @click="handleFormat">
                      内容格式化
                    </Button>
                  </Tooltip>
                  <Button class="ml-8 mr-2" type="primary" @click="saveContent">
                    确认
                  </Button>
                  <Button @click="cancelEdit">取消</Button>
                </div>
              </template>
            </div>
          </template>
          <div
            v-if="!editState.isEditing"
            class="content-area flex justify-center whitespace-pre-wrap text-base"
          >
            {{ menuState.content }}
          </div>
          <div v-else class="content-area flex w-full justify-center">
            <Input.TextArea
              v-model:value="editState.editContent"
              :auto-size="{ minRows: 10, maxRows: 30, minLength: 1000 }"
              class="w-full"
              show-count
            />
          </div>
        </Card>
      </div>
      <Tour
        v-model:open="tourOpen"
        :mask="{ color: 'rgba(0,0,0,0.7)' }"
        :steps="steps"
        :z-index="1001"
        placement="bottom"
        @close="handleOpen(false)"
        @finish="handleOpen(false)"
      />
    </Card>
  </div>
</template>

<style scoped lang="less">
.menu-item-container {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  width: 100%;
}

.menu-item-main {
  display: flex;
  align-items: center;
  flex: 1;
  min-width: 6em; // 至少展示约 6 个汉字宽度
  overflow: hidden;
}

.menu-item-title {
  min-width: 0;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
}

.menu-item-fee {
  flex-shrink: 0;
  margin-left: 6px;
}

.menu-item-actions {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-shrink: 0;
  width: 280px; // 右侧固定宽度
  min-width: 280px;
}

.menu-item-tags {
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
}

.menu-item-ops {
  flex-shrink: 0;
}

.edit-button {
  visibility: hidden;
}

.menu-item-container:hover .edit-button {
  visibility: visible;
}

.selected-item-button {
  visibility: visible;
}

.content-card {
  display: flex;
  flex-direction: column;
}

.content-card :deep(.ant-card-head) {
  position: sticky;
  top: 0;
  z-index: 10;
  background-color: white;
}

.content-card :deep(.ant-card-body) {
  display: flex;
  flex: 1;
  flex-direction: column;
  padding: 24px;
}

.content-area {
  flex: 1;
  width: 100%;
}

/* 非编辑状态下允许滚动 */
.content-area:not(:has(.ant-input-textarea)) {
  overflow-y: auto;
}

/* 编辑状态下的样式 */
.content-area :deep(.ant-input-textarea) {
  height: 100%;
}

.content-area :deep(.ant-input) {
  height: 100% !important;
  resize: none;
}

/* 隐藏纵向滚动条，保留滚动 */
.menu-list-wrapper,
.content-card,
.content-area {
  scrollbar-width: none; /* Firefox */
  -ms-overflow-style: none; /* IE/Edge */
}

.menu-list-wrapper::-webkit-scrollbar,
.content-card::-webkit-scrollbar,
.content-area::-webkit-scrollbar {
  display: none; /* Chrome/Safari */
}
</style>
