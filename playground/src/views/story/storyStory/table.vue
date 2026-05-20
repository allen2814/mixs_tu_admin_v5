<script setup lang="ts">
import type { StoryInfo } from './typings';

import type { VbenFormProps } from '#/adapter/form';
import type { VxeGridProps } from '#/adapter/vxe-table';

import { nextTick, onActivated, onMounted, ref } from 'vue';
import { useRouter } from 'vue-router';

import { Page, useVbenModal } from '@vben/common-ui';

import { Badge, Button, message, Popconfirm, Tag } from 'ant-design-vue';

import { useVbenVxeGrid } from '#/adapter/vxe-table';
import { deleteStoryApi, ExportStoryApi, getStoryListApi } from '#/api';
import { useStoryListCacheStore } from '#/store/story-list-cache';
import {
  createTabTableReload,
  restoreStoryListState,
  saveStoryListState,
  useActivatedReload,
} from '#/utils';
import EditableSort from '#/views/components/editableSort.vue';
import TagsMoreModal from '#/views/components/TagsMoreModal.vue';

import ContractExtraModal from './component/contractModal.vue';
import FeeExtraModal from './component/feeModal.vue';
import ExtraModal from './component/modal.vue';
import NoticeExtraModal from './component/noticeModal.vue';
import PayExtraModal from './component/payModal.vue';
// import ExtraContentModal from './component/contentModal.vue';
import ReviewExtraModal from './component/reviewModal.vue';
import { filterSchema } from './formData';
import { columns } from './tableData';

const props = defineProps<{
  platformType: string;
}>();

const router = useRouter();

const hiddenOnAdminTab = new Set(['is_contract', 'preview', 'serial_status']);

function buildColumns(platformType: string) {
  return columns(init)?.map((col) => {
    if (hiddenOnAdminTab.has(col.field || '')) {
      return {
        ...col,
        visible: platformType === '2',
      };
    }
    return col;
  });
}

const storyColumnVisibility = () => [
  { field: 'is_contract', visible: () => props.platformType === '2' },
  { field: 'preview', visible: () => props.platformType === '2' },
  { field: 'serial_status', visible: () => props.platformType === '2' },
];
const formOptions: VbenFormProps = {
  collapsed: false,
  schema: filterSchema,
  showCollapseButton: true,
  submitOnEnter: true,
};
const formRef = ref<Record<string, any>>();

const gridOptions: VxeGridProps<StoryInfo> = {
  columns: buildColumns(props.platformType),
  proxyConfig: {
    ajax: {
      query: async ({ page, sort }, formValues) => {
        formRef.value = formValues;
        return await getStoryListApi({
          orderBy: sort.field || ['sort_order', 'user_story_id'],
          orderType: sort.order || ['asc', 'desc'],
          page: page.currentPage,
          pageSize: page.pageSize,
          ...formValues,
          platformType: props.platformType,
        });
      },
    },
    sort: true,
  },
  sortConfig: {
    defaultSort: {
      field: '',
      order: '',
    },
    remote: true,
  },
};

const [Grid, gridApi] = useVbenVxeGrid({ formOptions, gridOptions });

const reloadOnTabChange = createTabTableReload(gridApi, {
  columnVisibility: storyColumnVisibility(),
});
useActivatedReload(gridApi, { useQuery: true });

async function init() {
  gridApi.query();
}

// const [ContentModal, modalApi] = useVbenModal({
//   connectedComponent: ExtraContentModal,
// });
// const openModal = (row?: StoryInfo) => {
//   modalApi.setData({
//     reload: query,
//     row,
//   });
//   modalApi.open();
// };

const deleteStory = async (item: StoryInfo) => {
  const dele = await deleteStoryApi({ ids: item?.user_story_id });
  if (dele) {
    message.success('删除成功');
  } else {
    message.warning({
      content: '删除失败',
    });
  }
  init();
};

const [ReviewModal, reviewModalApi] = useVbenModal({
  connectedComponent: ReviewExtraModal,
});
const openReviewModal = (row: StoryInfo) => {
  reviewModalApi.setData({
    id: row.user_story_id,
    path: '/social/story/review',
    reload: init,
    row,
  });
  reviewModalApi.open();
};

const [ContractModal, contractModalApi] = useVbenModal({
  connectedComponent: ContractExtraModal,
});
const openContractModal = (row: StoryInfo) => {
  contractModalApi.setData({
    id: row.user_story_id,
    path: '/social/story/change/contract',
    reload: init,
    row,
    title: '签约管理',
  });
  contractModalApi.open();
};

const [Modal, modalApi] = useVbenModal({
  connectedComponent: ExtraModal,
});
const openModal = (isUpdate?: boolean, row?: StoryInfo) => {
  modalApi.setData({
    isUpdate,
    reload: init,
    row,
  });
  modalApi.open();
};
const handleMenu = async (row: any) => {
  await saveStoryListState(gridApi, props.platformType);
  router.push({
    path: '/story/menu',
    query: {
      platformType: props.platformType,
      user_story_id: row.user_story_id,
    },
  });
};

const listCacheStore = useStoryListCacheStore();

onMounted(async () => {
  await nextTick();
  await restoreStoryListState(gridApi);
});

// keep-alive 返回时组件不会 remount，仅清除缓存标记避免下次误恢复
onActivated(() => {
  if (listCacheStore.pendingRestore) {
    listCacheStore.markRestored();
  }
});

const [NoticeModal, noticeModalApi] = useVbenModal({
  connectedComponent: NoticeExtraModal,
});
const openNotice = (isUpdate: boolean, row?: null | StoryInfo) => {
  noticeModalApi.setData({
    id: row?.user_story_id,
    isUpdate,
    path: '/social/story/notice',
    reload: init,
    row,
  });
  noticeModalApi.open();
};

const [FeeModal, feeModalApi] = useVbenModal({
  connectedComponent: FeeExtraModal,
});
const openFeeModal = (row?: null | StoryInfo) => {
  feeModalApi.setData({
    reload: init,
    row,
  });
  feeModalApi.open();
};

const [PayModal, payModalApi] = useVbenModal({
  connectedComponent: PayExtraModal,
});
const openPayModal = (row?: null | StoryInfo) => {
  payModalApi.setData({
    reload: init,
    row,
  });
  payModalApi.open();
};

const [TagsMoreModalComp, tagsMoreModalApi] = useVbenModal({
  connectedComponent: TagsMoreModal,
});
const openTagsMoreModal = (tags: string[], title = '全部关键词') => {
  tagsMoreModalApi.setData({ tags, title });
  tagsMoreModalApi.open();
};

function getTagList(tagsStr: string | undefined): string[] {
  if (!tagsStr) return [];
  return tagsStr
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);
}

const handleSaving = (row: any) => {
  router.push({
    path: '/story/saving',
    query: {
      type: 1,
      user_story_id: row.user_story_id,
    },
  });
};

const handleCreator = (row: any) => {
  window.open(
    `http://author.xiread.cn/stories/story?sign=creator-u&user_story_author_id=${row.author?.user_story_author_id}&type=1`,
    '_blank',
  );
};

async function exportData() {
  await ExportStoryApi(formRef.value);
}

defineExpose({
  reload: gridApi.query,
  reloadOnTabChange,
});
</script>

<template>
  <div>
    <Page auto-content-height>
      <Grid>
        <template #toolbar-tools>
          <div class="flex gap-2">
            <Button @click="exportData"> 导出 </Button>
            <Button
              type="primary"
              @click="openNotice(false, null)"
              v-access:code="['social:story:update']"
              v-show="props.platformType === '2'"
            >
              多用户发送消息
            </Button>
            <Button
              type="primary"
              @click="openModal()"
              v-access:code="['social:story:save']"
            >
              创建小说
            </Button>
          </div>
        </template>
        <template #edit_num="{ row }">
          <EditableSort
            :access-code="['social:story:update']"
            :id="row.user_story_id"
            path="/social/story/update"
            field="sort_order"
            :query="init"
            :row="row"
          />
        </template>
        <template #keywords="{ row }">
          <div
            v-if="row.keywords"
            class="flex flex-wrap items-center gap-x-2 gap-y-1 whitespace-pre-wrap"
          >
            <Tag
              v-for="(name, index) in getTagList(row?.keywords).length > 5
                ? getTagList(row?.keywords).slice(0, 5)
                : getTagList(row?.keywords)"
              :key="index"
              color="#f9778e"
              class="!mr-0 mt-1"
            >
              {{ name }}
            </Tag>
            <Button
              v-if="getTagList(row?.keywords).length > 5"
              type="link"
              class="!h-auto !p-0 text-xs"
              @click.stop="
                openTagsMoreModal(getTagList(row?.keywords), '全部关键词')
              "
            >
              查看更多
            </Button>
          </div>
        </template>
        <template #action="{ row }">
          <div>
            <Badge
              v-if="row.chapter_reviewed === 1 && props.platformType === '2'"
            >
              <template #count>
                <span
                  style="
                    display: inline-block;
                    min-width: auto;
                    height: 16px;
                    padding: 0 4px;
                    font-size: 12px;
                    line-height: 16px;
                    color: #fff;
                    background-color: #ff4d4f;
                    border-radius: 9px;
                  "
                >
                  待审
                </span>
              </template>
              <Button
                key="list-menu-edit"
                class="anticon"
                type="text"
                v-access:code="['social:story:update']"
                @click="handleMenu(row)"
              >
                目录
              </Button>
            </Badge>
            <Button
              v-else
              key="list-menu-edit"
              class="anticon"
              type="text"
              v-access:code="['social:story:update']"
              @click="handleMenu(row)"
            >
              目录
            </Button>
            <Button
              key="list-story-update"
              class="anticon"
              type="text"
              @click="openModal(true, row)"
              v-access:code="['social:story:update']"
            >
              编辑
            </Button>
          </div>
          <div>
            <Button
              v-show="props.platformType === '2'"
              key="list-story-review"
              class="anticon"
              type="text"
              @click="openReviewModal(row)"
              :disabled="row.review !== 3"
              v-access:code="['social:story:review', 'social:story:update']"
            >
              {{ row.review === 3 ? '审核' : '已审核' }}
            </Button>
            <Button
              v-show="props.platformType === '2'"
              key="list-story-notice"
              class="anticon"
              type="text"
              v-access:code="['social:story:update']"
              @click="openNotice(true, row)"
            >
              发送消息
            </Button>
          </div>
          <div>
            <Button
              key="list-story-pay"
              class="anticon"
              type="text"
              @click="openPayModal(row)"
              v-access:code="['novel:remittance:save']"
            >
              打款编辑
            </Button>
            <Button
              key="list-story-fee"
              class="anticon"
              type="text"
              @click="openFeeModal(row)"
              v-access:code="['novel:manuscript:save']"
            >
              稿费编辑
            </Button>
          </div>
          <div>
            <Button
              key="list-story-saving"
              class="anticon"
              type="text"
              @click="handleSaving(row)"
              v-access:code="['novel:manuscript:index']"
            >
              稿费明细
            </Button>
            <Button
              key="list-story-pay"
              class="anticon"
              type="text"
              @click="handleCreator(row)"
              v-access:code="['novel:manuscript:index']"
            >
              前往创作者
            </Button>
          </div>
          <div
            v-show="props.platformType === '2'"
            v-access:code="['social:story:contract']"
          >
            <Badge v-if="row.contract_status === 1">
              <template #count>
                <span
                  style="
                    display: inline-block;
                    min-width: auto;
                    height: 16px;
                    padding: 0 4px;
                    font-size: 12px;
                    line-height: 16px;
                    color: #fff;
                    background-color: #ff4d4f;
                    border-radius: 9px;
                  "
                >
                  待审
                </span>
              </template>
              <Button
                key="list-story-contract"
                class="anticon"
                type="text"
                @click="openContractModal(row)"
                v-access:code="['social:story:update']"
              >
                签约管理
              </Button>
            </Badge>
            <Button
              v-else
              key="list-story-contract"
              class="anticon"
              type="text"
              @click="openContractModal(row)"
              v-access:code="['social:story:contract']"
            >
              签约管理
            </Button>
          </div>
          <div>
            <Popconfirm
              cancel-text="否"
              ok-text="是"
              title="确认删除吗？"
              @cancel="() => {}"
              @confirm="deleteStory(row)"
            >
              <Button
                key="list-story-delete"
                class="anticon"
                type="text"
                danger
                v-access:code="['social:story:delete']"
              >
                删除
              </Button>
            </Popconfirm>
          </div>
        </template>
      </Grid>
    </Page>
    <ReviewModal />
    <ContractModal />
    <NoticeModal />
    <FeeModal />
    <PayModal />
    <TagsMoreModalComp />
    <Modal />
  </div>
</template>

<style scoped lang="less">
.anticon {
  font-weight: 550;
  font-size: 15px;
}
</style>
