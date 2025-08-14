<script setup lang="ts">
import type { VbenFormProps } from '@vben/common-ui';

import type { SystemAttachmentInfo } from './typings';

import type { VxeGridProps } from '#/adapter/vxe-table';

import { Page } from '@vben/common-ui';

import { Button, message, Popconfirm } from 'ant-design-vue';

import { useVbenVxeGrid } from '#/adapter/vxe-table';
import { deleteSystemAttachmentApi, getSystemAttachmentListApi } from '#/api';

import { filterSchema } from './formData';
import { columns } from './tableData';

const formOptions: VbenFormProps = {
  collapsed: false,
  schema: filterSchema,
  showCollapseButton: true,
  submitOnEnter: true,
};

const gridOptions: VxeGridProps<SystemAttachmentInfo> = {
  columns,
  height: 'auto',
  proxyConfig: {
    ajax: {
      query: async ({ page }, formValues) => {
        return await getSystemAttachmentListApi({
          orderBy: ['id'],
          orderType: ['desc'],
          page: page.currentPage,
          pageSize: page.pageSize,
          ...formValues,
        });
      },
    },
  },
};
const [Grid, { query }] = useVbenVxeGrid({ formOptions, gridOptions });

const deleteAttachment = async (item: SystemAttachmentInfo) => {
  const dele = await deleteSystemAttachmentApi({ ids: item?.id });
  if (dele) {
    message.success('删除成功');
  } else {
    message.warning({
      content: '删除失败',
    });
  }
  query();
};

const downloadAttachment = (item: SystemAttachmentInfo) => {
  // eslint-disable-next-line no-console
  console.log(item);
};
</script>

<template>
  <div class="p-2">
    <Page auto-content-height>
      <Grid>
        <template #action="{ row }">
          <Button
            key="list-system-attachment-download"
            class="anticon"
            type="link"
            @click="downloadAttachment(row)"
          >
            下载
          </Button>
          <Popconfirm
            cancel-text="否"
            ok-text="是"
            title="确认删除吗？"
            @cancel="() => {}"
            @confirm="deleteAttachment(row)"
          >
            <Button
              key="list-system-attachment-delete"
              class="anticon"
              type="link"
              danger
            >
              删除
            </Button>
          </Popconfirm>
        </template>
      </Grid>
    </Page>
    <Modal />
  </div>
</template>

<style scoped lang="less">
.anticon {
  font-weight: 550;
  font-size: 15px;
}
</style>
