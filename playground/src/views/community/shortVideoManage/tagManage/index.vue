<script setup lang="ts">
import type { ShortVideoTagInfo } from './typings';

import type { VbenFormProps } from '#/adapter/form';
import type { VxeGridProps } from '#/adapter/vxe-table';

import { Page, useVbenModal } from '@vben/common-ui';

import { Button, message, Popconfirm } from 'ant-design-vue';

import { useVbenVxeGrid } from '#/adapter/vxe-table';
import { deleteShortVideoTagApi, getShortVideoTagListApi } from '#/api';

import ExtraModal from './component/modal.vue';
import { filterSchema } from './formData';
import { columns } from './tableData';

const formOptions: VbenFormProps = {
  collapsed: false,
  schema: filterSchema,
  showCollapseButton: true,
  submitOnEnter: true,
};

const gridOptions: VxeGridProps<ShortVideoTagInfo> = {
  columns,
  height: 'auto',
  proxyConfig: {
    ajax: {
      query: async ({ page, sort }, formValues) => {
        return await getShortVideoTagListApi({
          orderBy: sort.field ?? 'id',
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
    defaultSort: { field: 'id', order: 'desc' },
    remote: true,
  },
};

const [Grid, { query }] = useVbenVxeGrid({ formOptions, gridOptions });

const [Modal, modalApi] = useVbenModal({
  connectedComponent: ExtraModal,
});

const openModal = (isUpdate?: boolean, row?: ShortVideoTagInfo) => {
  modalApi.setData({
    isUpdate,
    reload: query,
    row,
  });
  modalApi.open();
};

const del = async (item: ShortVideoTagInfo) => {
  const res = await deleteShortVideoTagApi({ ids: item?.id! });
  if (res) {
    message.success('删除成功');
  } else {
    message.warning({ content: '删除失败' });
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
            v-access:code="['social:short:video:tag:save']"
          >
            创建标签
          </Button>
        </template>
        <template #action="{ row }">
          <Button
            class="anticon"
            type="link"
            @click="openModal(true, row)"
            v-access:code="['social:short:video:tag:update']"
          >
            编辑
          </Button>
          <Popconfirm
            cancel-text="否"
            ok-text="是"
            title="确认删除吗？"
            @cancel="() => {}"
            @confirm="del(row)"
          >
            <Button
              class="anticon"
              type="link"
              danger
              v-access:code="['social:short:video:tag:delete']"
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
