<script setup lang="ts">
import type { VbenFormProps } from '@vben/common-ui';

import type { ComedyCategoryInfo } from './typings';

import type { VxeGridProps } from '#/adapter/vxe-table';

import { Page, useVbenModal } from '@vben/common-ui';

import { Button, message, Popconfirm } from 'ant-design-vue';

import { useVbenVxeGrid } from '#/adapter/vxe-table';
import { deleteComedyCategoryApi, getComedyCategoryListApi } from '#/api';
import { useActivatedReload } from '#/utils';

import ExtraModal from './component/modal.vue';
import { filterSchema } from './formData';
import { columns } from './tableData';

const { categoryId } = defineProps<{
  categoryId: number;
}>();

const formOptions: VbenFormProps = {
  collapsed: false,
  schema: filterSchema,
  showCollapseButton: true,
  submitOnEnter: true,
};

const gridOptions: VxeGridProps<ComedyCategoryInfo> = {
  columns,
  proxyConfig: {
    ajax: {
      query: async ({ page }, formValues) => {
        return await getComedyCategoryListApi({
          category_id: categoryId,
          page: page.currentPage,
          pageSize: page.pageSize,
          ...formValues,
        });
      },
    },
  },
};

const [Grid, gridApi] = useVbenVxeGrid({ formOptions, gridOptions });

// 组件激活时（keep-alive 切换回来时）重新请求数据
useActivatedReload(gridApi);

const [Modal, modalApi] = useVbenModal({
  connectedComponent: ExtraModal,
});

const openModal = (isUpdate?: boolean, row?: ComedyCategoryInfo) => {
  modalApi.setData({
    defaultCategoryId: isUpdate ? undefined : categoryId,
    isUpdate,
    reload: gridApi.query,
    row,
  });
  modalApi.open();
};

const deleteRow = async (row: ComedyCategoryInfo) => {
  try {
    await deleteComedyCategoryApi({
      category_id: row.category_id,
      ids: String(row.id),
    });
    message.success('删除成功');
    gridApi.query();
  } catch {
    message.warning('删除失败');
  }
};

defineExpose({ reload: gridApi.query });
</script>

<template>
  <Page auto-content-height>
    <Grid>
      <template #toolbar-tools>
        <Button type="primary" @click="openModal(false)">新增分类</Button>
      </template>
      <template #action="{ row }">
        <Button class="anticon" type="link" @click="openModal(true, row)">
          编辑
        </Button>
        <Popconfirm
          cancel-text="取消"
          ok-text="确定"
          title="确定删除该分类吗？"
          @confirm="deleteRow(row)"
        >
          <Button class="anticon" danger type="link">删除</Button>
        </Popconfirm>
      </template>
    </Grid>
  </Page>
  <Modal />
</template>

<style scoped lang="less">
.anticon {
  font-weight: 550;
  font-size: 15px;
}
</style>
