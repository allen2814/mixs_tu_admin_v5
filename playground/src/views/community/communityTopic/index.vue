<script setup lang="ts">
import type { CommunityTopic } from './typings';

import type { VbenFormProps } from '#/adapter/form';
import type { VxeGridProps } from '#/adapter/vxe-table';

import { computed, ref } from 'vue';

import { Page } from '@vben/common-ui';

import { Button, message, Popconfirm } from 'ant-design-vue';

import { useVbenVxeGrid } from '#/adapter/vxe-table';
import {
  deleteCommunityTopicApi,
  ExportCommunityTopicApi,
  getCommunityTopicListApi,
} from '#/api';

import { filterSchema } from './formData';
import { columns } from './tableData';

const formOptions: VbenFormProps = {
  collapsed: false,
  schema: filterSchema,
  showCollapseButton: true,
  submitOnEnter: true,
};
const formRef = ref<Record<string, any>>();

const gridColumns = computed(() => {
  return columns(init);
});

const gridOptions: VxeGridProps<CommunityTopic> = {
  columns: gridColumns.value,
  height: 'auto',
  proxyConfig: {
    ajax: {
      query: async ({ page, sort }, formValues) => {
        formRef.value = formValues;
        return await getCommunityTopicListApi({
          orderBy: sort.field ?? 'social_topic_id',
          orderType: sort.order ?? 'desc',
          page: page.currentPage,
          pageSize: page.pageSize,
          ...formValues,
        });
      },
    },
    sort: true,
  },
  sortConfig: {
    defaultSort: { field: 'social_topic_id', order: 'desc' },
    remote: true,
  },
};
const [Grid, { query }] = useVbenVxeGrid({ formOptions, gridOptions });

function init() {
  query();
}

const deleteTopic = async (item: CommunityTopic) => {
  const dele = await deleteCommunityTopicApi({ ids: item?.social_topic_id });
  if (dele) {
    message.success('删除成功');
  } else {
    message.warning({
      content: '删除失败',
    });
  }
  init();
};

async function exportData() {
  await ExportCommunityTopicApi(formRef.value);
}
</script>

<template>
  <div class="p-2">
    <Page auto-content-height>
      <Grid>
        <template #toolbar-tools>
          <Button class="mr-2" type="primary" @click="exportData">
            导出
          </Button>
        </template>
        <template #action="{ row }">
          <Popconfirm
            cancel-text="否"
            ok-text="是"
            title="确认删除吗？"
            @cancel="() => {}"
            @confirm="deleteTopic(row)"
          >
            <Button
              key="list-community-topic-delete"
              class="anticon"
              type="link"
              danger
              v-access:code="['social:topic:delete']"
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
