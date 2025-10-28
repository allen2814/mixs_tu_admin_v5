<script setup lang="ts">
import type { CommunityTopicComent } from './typings';

import type { VbenFormProps } from '#/adapter/form';
import type { VxeGridProps } from '#/adapter/vxe-table';

import { ref } from 'vue';

import { Page } from '@vben/common-ui';

import { Button, message, Popconfirm } from 'ant-design-vue';

import { useVbenVxeGrid } from '#/adapter/vxe-table';
import {
  deleteCommunityTopicComentApi,
  ExportFileApi,
  getCommunityTopicComentListApi,
  putAllDeleteCommunityTopicComentApi,
  restoreCommunityTopicComentApi,
} from '#/api';

import { filterSchema } from './formData';
import { columns } from './tableData';

const delFormRef = ref<Record<string, any>>();
const count = ref(0);

const formOptions: VbenFormProps = {
  collapsed: false,
  schema: filterSchema,
  showCollapseButton: true,
  submitOnEnter: true,
};

const gridOptions: VxeGridProps<CommunityTopicComent> = {
  columns: columns(init),
  height: 'auto',
  proxyConfig: {
    ajax: {
      query: async ({ page }, formValues) => {
        delFormRef.value = formValues;
        return await getCommunityTopicComentListApi({
          page: page.currentPage,
          pageSize: page.pageSize,
          ...formValues,
        });
      },
    },
  },
};
const [Grid, { query }] = useVbenVxeGrid({ formOptions, gridOptions });

function init() {
  query();
}

const handleRestore = async (row: CommunityTopicComent) => {
  const res = await restoreCommunityTopicComentApi(row.id);
  if (res) {
    message.success('恢复成功');
    query();
  }
};

const deleteTopicComment = async (item: CommunityTopicComent) => {
  const dele = await deleteCommunityTopicComentApi({ ids: item?.id });
  if (dele) {
    message.success('删除成功');
  } else {
    message.warning({
      content: '删除失败',
    });
  }
  query();
};

const deleteAll = async (is_delete: boolean) => {
  const dele = await putAllDeleteCommunityTopicComentApi({
    ...delFormRef.value,
    is_delete,
  });
  count.value = dele?.count;
  if (dele && is_delete) {
    message.success('删除成功');
    query();
  }
};
const exportData = async () => {
  await ExportFileApi(
    delFormRef.value,
    '话题评论.xlsx',
    '/social/topic/reply/export',
  );
};
</script>

<template>
  <div class="p-2">
    <Page auto-content-height>
      <Grid>
        <template #toolbar-tools>
          <Button
            @click="exportData"
            class="mr-2"
            v-access:code="['social:topic:reply:export']"
          >
            导出
          </Button>
          <Popconfirm
            cancel-text="否"
            ok-text="是"
            title="你确认要删除所选评论吗？"
            @cancel="() => {}"
            @confirm="deleteAll(true)"
            @visible-change="(visible: boolean) => visible && deleteAll(false)"
            v-access:code="['social:topic:reply:batchdelete']"
          >
            <template #description>
              <span>
                本次删除共
                <span class="text-red-500">{{ count || 0 }}</span>
                条评论
              </span>
            </template>
            <Button type="primary"> 一键删除 </Button>
          </Popconfirm>
        </template>
        <template #action="{ row }">
          <Button
            key="list-community-topic-comment-restore"
            class="anticon"
            type="link"
            @click="handleRestore(row)"
            :disabled="row.is_recover !== 1"
            v-access:code="['social:topic:reply:update']"
          >
            恢复
          </Button>
          <Popconfirm
            cancel-text="否"
            ok-text="是"
            title="确认删除吗？"
            @cancel="() => {}"
            @confirm="deleteTopicComment(row)"
          >
            <Button
              key="list-community-topic-comment-delete"
              class="anticon"
              type="link"
              danger
              v-access:code="['social:topic:reply:delete']"
            >
              删除
            </Button>
          </Popconfirm>
        </template>
      </Grid>
    </Page>
  </div>
</template>

<style scoped lang="less">
.anticon {
  font-weight: 550;
  font-size: 15px;
}
</style>
