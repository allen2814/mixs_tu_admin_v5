<script setup lang="ts">
import type { ComedyCommentInfo } from './typings';

import type { VbenFormProps } from '#/adapter/form';
import type { VxeGridProps } from '#/adapter/vxe-table';

import { computed } from 'vue';

import { useAccess } from '@vben/access';
import { Page, useVbenModal } from '@vben/common-ui';

import { Avatar, Button, message, Popconfirm } from 'ant-design-vue';

import { useVbenVxeGrid } from '#/adapter/vxe-table';
import {
  deleteComedyCommentApi,
  getComedyCommentListApi,
  recoverComedyCommentApi,
} from '#/api';

import BatchExtraModal from './component/batchModal.vue';
import ExtraModal from './component/modal.vue';
import { filterSchema } from './formData';
import { columns } from './tableData';

const { hasAccessByCodes } = useAccess();

const formOptions: VbenFormProps = {
  collapsed: false,
  schema: filterSchema.filter((item) => {
    if (item.fieldName === 'user_id') {
      return hasAccessByCodes(['user:user:index']);
    }
    return true;
  }),
  showCollapseButton: true,
  submitOnEnter: true,
};

function normalizeListItem(raw: Record<string, any>): ComedyCommentInfo {
  const is_fake = raw.is_fake;
  let type_id = raw.type_id;
  if (type_id === undefined || type_id === null) {
    if (is_fake === 1) {
      type_id = 2;
    } else if (is_fake === 0) {
      type_id = 1;
    }
  }
  return {
    ...raw,
    comment_id: raw.comment_id ?? raw.id,
    type_id,
  } as ComedyCommentInfo;
}

const gridColumns = computed(() => {
  return columns(init);
});

const gridOptions: VxeGridProps<ComedyCommentInfo> = {
  columns: gridColumns.value,
  height: 'auto',
  proxyConfig: {
    ajax: {
      query: async ({ page }, formValues) => {
        const res = await getComedyCommentListApi({
          orderBy: 'comment_id',
          orderType: 'desc',
          page: page.currentPage,
          pageSize: page.pageSize,
          show_user: true,
          ...formValues,
        });
        const raw = res as any;
        if (Array.isArray(raw)) {
          const items = raw.map((item) => normalizeListItem(item));
          return {
            pageInfo: { total: items.length },
            items,
          };
        }
        const list = raw?.items ?? raw?.list ?? [];
        const items = Array.isArray(list)
          ? list.map((item) => normalizeListItem(item))
          : [];
        const total = raw?.pageInfo?.total ?? raw?.total ?? items.length;
        return {
          pageInfo: { total },
          items,
        };
      },
    },
  },
};
const [Grid, { query }] = useVbenVxeGrid({ formOptions, gridOptions });

const [Modal, modalApi] = useVbenModal({
  connectedComponent: ExtraModal,
});

const [BatchModal, batchModalApi] = useVbenModal({
  connectedComponent: BatchExtraModal,
});

const openModal = (isUpdate?: boolean, row?: ComedyCommentInfo) => {
  modalApi.setData({
    isUpdate,
    reload: query,
    row,
  });
  modalApi.open();
};

const openBatchModal = (isUpdate?: boolean, row?: ComedyCommentInfo) => {
  batchModalApi.setData({
    isUpdate,
    reload: query,
    row,
  });
  batchModalApi.open();
};

function init() {
  query();
}

const deleteComment = async (item: ComedyCommentInfo) => {
  const dele = await deleteComedyCommentApi({ ids: String(item?.comment_id) });
  if (dele) {
    message.success('删除成功');
  } else {
    message.warning({
      content: '删除失败',
    });
  }
  query();
};

const recoverComment = async (item: ComedyCommentInfo) => {
  const recover = await recoverComedyCommentApi(item.comment_id);
  if (recover) {
    message.success('恢复成功');
  } else {
    message.warning({
      content: '恢复失败',
    });
  }
  query();
};
</script>

<template>
  <div class="p-2">
    <Page auto-content-height>
      <Grid>
        <template #toolbar-tools>
          <Button
            type="primary"
            @click="openModal()"
            v-access:code="['comedy:comment:save']"
          >
            新增评论
          </Button>
          <Button
            class="ml-2"
            @click="openBatchModal()"
            v-access:code="['comedy:comment:save']"
          >
            批量新增
          </Button>
        </template>
        <template #colAnime="{ row }">
          <div class="flex flex-col justify-around py-1 pl-2 text-left">
            <span class="text-base font-normal">
              {{ row.anime_name || row.album?.name || '—' }}
              <span
                v-if="row.series_alias || row.album?.series_name"
                class="text-gray-500"
              >
                {{ row.series_alias || row.album?.series_name }}
              </span>
            </span>
          </div>
        </template>
        <template #colUser="{ row }">
          <div class="flex items-center justify-center gap-3 py-2">
            <Avatar
              v-if="
                row.user_avatar || row.user?.info?.avatar || row.user?.avatar
              "
              :src="
                row.user_avatar || row.user?.info?.avatar || row.user?.avatar
              "
              :size="48"
              style="border-radius: 8px"
            />
            <div class="flex flex-col text-left text-sm">
              <span>
                {{
                  row.user_name ||
                  row.user?.nickname ||
                  row.user?.original_nickname ||
                  row.user?.info?.nickname ||
                  '—'
                }}
              </span>
              <span class="mt-1 text-xs text-gray-500">
                {{ row.user_id }}
              </span>
            </div>
          </div>
        </template>
        <template #action="{ row }">
          <Button
            key="list-comedy-comment-recover"
            class="anticon"
            type="link"
            @click="recoverComment(row)"
            v-if="row.is_recover === 1"
          >
            内容恢复
          </Button>
          <Popconfirm
            cancel-text="否"
            ok-text="是"
            title="确认删除吗？"
            @cancel="() => {}"
            @confirm="deleteComment(row)"
          >
            <Button
              key="list-comedy-comment-delete"
              class="anticon"
              type="link"
              danger
              v-access:code="['comedy:comment:delete']"
            >
              删除
            </Button>
          </Popconfirm>
        </template>
      </Grid>
    </Page>
    <BatchModal />
    <Modal />
  </div>
</template>

<style scoped lang="less">
.anticon {
  font-weight: 550;
  font-size: 15px;
}
</style>
