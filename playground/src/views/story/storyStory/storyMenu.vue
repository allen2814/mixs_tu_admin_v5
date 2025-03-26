<script setup lang="ts">
import type { ItemType } from 'ant-design-vue';

import { computed, onMounted, reactive, ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';

import { useVbenModal } from '@vben/common-ui';
import { ChevronLeft, Copy, RotateCw } from '@vben/icons';

import { useClipboard } from '@vueuse/core';
import {
  Button,
  Card,
  Input,
  Menu,
  message,
  Modal,
  Popconfirm,
} from 'ant-design-vue';

import {
  storyMenuDeleteApi,
  storyMenuDetailApi,
  storyMenuListApi,
  storyMenuUpdateApi,
} from '#/api';
import Banner from '#/views/components/banner.vue';

import ExtraModal from './component/menuModal.vue';
import DetailHeader from './detailHeader.vue';
// 改进类型定义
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
  title?: string;
};

const { copy } = useClipboard({ legacy: true });

const router = useRouter();
const route = useRoute();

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

// 请求详情数据的loading
const detailLoading = ref(false);

// 编辑状态管理
const editState = reactive({
  editContent: '',
  isEditing: false,
});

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
  router.push({ path: '/story/story' });
};

const runInit = async () => {
  try {
    menuLoading.value = true;
    const res = await storyMenuListApi(
      route.query.user_story_id as number | string,
    );
    if (!res || res.length === 0) return;
    menuState.menuList = res;

    // 只在首次加载时自动选择第一项
    if (!isInitialized.value) {
      const firstItem = res[0];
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

onMounted(() => {
  runRefresh();
});

// 保存内容的方法
const saveContent = async () => {
  const findItem = menuState.menuList.find(
    (item) => item.id === Number(menuState.selectedKeys[0]),
  );
  try {
    if (editState.editContent.length < 1000) {
      message.error('内容不能少于1000字');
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
    await runInit();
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
    isUpdate,
    reload: runInit,
    ...row,
    user_story_id: route.query.user_story_id,
  });
  modalApi.open();
};

const menuDelete = async (ids: number) => {
  await storyMenuDeleteApi(ids);
  runInit();
  message.success('删除成功');
};

const handleCopy = async () => {
  await copy(menuState.content);
  message.success('复制成功');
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
        <div class="min-w-[400px] rounded-lg border border-slate-200">
          <DetailHeader :item="detailState" :menu-list="menuState.menuList" />
          <Banner
            :style="{ margin: '0', marginTop: '10px' }"
            is-circle
            title="目录"
          >
            <template #extra>
              <Button
                class="mr-2 text-[#0891b2]"
                type="text"
                @click="openModal(false, {})"
              >
                添加
              </Button>
            </template>
          </Banner>
          <MenuModal />
          <Menu
            v-model:selected-keys="menuState.selectedKeys"
            :loading="menuLoading"
            mode="inline"
            style="max-height: 45%; margin-right: 20px; overflow-y: auto"
            @click="clickMenu"
          >
            <Menu.Item v-for="it in menuItems" :key="it.key">
              <div class="menu-item-container">
                <span class="text-base font-semibold">
                  {{ it?.title }}
                  <span
                    v-if="it?.is_free === 2"
                    class="text-sm"
                    style="color: #ea5506"
                  >
                    收费
                  </span>
                </span>
                <div class="flex items-center gap-2">
                  <Button
                    :class="{
                      'selected-item-button': menuState.selectedKeys.includes(
                        it.key,
                      ),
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
                        'selected-item-button': menuState.selectedKeys.includes(
                          it.key,
                        ),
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
            </Menu.Item>
          </Menu>
        </div>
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
                  <Button class="mx-4 w-full" size="sm" @click="handleCopy">
                    <Copy class="mr-2 size-3" />
                    一键复制
                  </Button>
                  <Button type="primary" @click="startEdit">
                    {{ !menuState.content ? '编辑内容' : '修改内容' }}
                  </Button>
                </div>
              </template>
              <template v-else>
                <Button class="mr-2" type="primary" @click="saveContent">
                  确认
                </Button>
                <Button @click="cancelEdit">取消</Button>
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
    </Card>
  </div>
</template>

<style scoped lang="less">
.menu-item-container {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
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
</style>
