<script lang="ts" setup>
import type {
  ActiveQuestionActivityInfo,
  ActiveQuestionItemInfo,
} from '../typings';

import type { VxeGridProps } from '#/adapter/vxe-table';

import { ref } from 'vue';

import { Page, useVbenDrawer, useVbenModal } from '@vben/common-ui';

import { Button, message, Popconfirm } from 'ant-design-vue';

import { useVbenVxeGrid } from '#/adapter/vxe-table';
import {
  deleteActiveQuestionAlbumApi,
  getActiveQuestionAlbumListApi,
} from '#/api';

import QuestionFormModal from './questionFormModal.vue';
import { questionColumns } from './questionTableData';

const data = ref<{
  question_id?: number;
  reload?: () => void;
  row?: ActiveQuestionActivityInfo;
}>({});

const gridOptions = ref<VxeGridProps<ActiveQuestionItemInfo>>({
  columns: questionColumns,
  height: 'auto',
  proxyConfig: {
    ajax: {
      query: async ({ page }) => {
        if (!data.value.row?.id) {
          return {
            pageInfo: { total: 0 },
            items: [],
          };
        }
        const result = (await getActiveQuestionAlbumListApi({
          page: page.currentPage,
          pageSize: page.pageSize,
          question_id: data.value.row.id,
        })) as any;
        return result;
      },
    },
  },
  showHeader: true,
});

const [Grid, { query }] = useVbenVxeGrid({
  gridOptions: gridOptions as VxeGridProps<ActiveQuestionItemInfo>,
});

const [QuestionFormModalComponent, questionFormModalApi] = useVbenModal({
  connectedComponent: QuestionFormModal,
});

const openQuestionFormModal = (
  isUpdate?: boolean,
  row?: ActiveQuestionItemInfo,
) => {
  questionFormModalApi.setData({
    isUpdate,
    question_id: data.value?.row?.id,
    reload: async () => {
      await query();
    },
    row,
  });
  questionFormModalApi.open();
};

const deleteItem = async (item: ActiveQuestionItemInfo) => {
  if (!item?.id) return;
  const del = await deleteActiveQuestionAlbumApi({ ids: item.id });
  if (del) {
    message.success('删除成功');
    await query();
  } else {
    message.warning({ content: '删除失败' });
  }
};

const [Drawer, drawerApi] = useVbenDrawer({
  onCancel() {
    data.value.reload?.();
    drawerApi.close();
  },
  onConfirm() {
    data.value.reload?.();
    drawerApi.close();
  },
  onOpenChange(isOpen: boolean) {
    if (isOpen) {
      const init = drawerApi.getData<Record<string, any>>();
      data.value = init;
      query();
    }
  },
});
</script>
<template>
  <Drawer destroy-on-close title="答题管理" class="w-2/3">
    <Page auto-content-height>
      <Grid>
        <template #toolbar-tools>
          <Button
            type="primary"
            @click="openQuestionFormModal()"
            v-access:code="['activity:question:album:save']"
          >
            新增答题
          </Button>
        </template>
        <template #action="{ row }">
          <Button
            key="list-question-edit"
            class="anticon"
            type="link"
            @click="openQuestionFormModal(true, row)"
            v-access:code="['activity:question:album:update']"
          >
            编辑
          </Button>
          <Popconfirm
            cancel-text="否"
            ok-text="是"
            title="确认删除吗？"
            @cancel="() => {}"
            @confirm="deleteItem(row)"
            v-access:code="['activity:question:album:delete']"
          >
            <Button
              key="list-question-delete"
              class="anticon"
              type="link"
              danger
              v-access:code="['activity:question:album:delete']"
            >
              删除
            </Button>
          </Popconfirm>
        </template>
      </Grid>
    </Page>
    <QuestionFormModalComponent />
  </Drawer>
</template>

<style scoped lang="less">
.anticon {
  font-weight: 550;
  font-size: 15px;
}
</style>
