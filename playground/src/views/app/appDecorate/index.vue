<script setup lang="ts">
import type { VbenFormProps } from '@vben/common-ui';

import type { AppDecorateInfo } from './typings';

import type { VxeGridProps } from '#/adapter/vxe-table';

import { useVbenModal } from '@vben/common-ui';

import { Button, message, Popconfirm } from 'ant-design-vue';

import { useVbenVxeGrid } from '#/adapter/vxe-table';
import { deleteAppDecorateApi, getAppDecorateListApi } from '#/api';

import ExtraModal from './component/modal.vue';
import { filterSchema } from './formData';
import { columns } from './tableData';

const formOptions: VbenFormProps = {
  collapsed: false,
  schema: filterSchema,
  showCollapseButton: true,
  submitOnEnter: true,
};
const gridOptions: VxeGridProps<AppDecorateInfo> = {
  columns: columns(),
  proxyConfig: {
    ajax: {
      query: async ({ page }, formValues) => {
        return await getAppDecorateListApi({
          orderBy: 'id',
          orderType: 'desc',
          page: page.currentPage,
          pageSize: page.pageSize,
          ...formValues,
        });
      },
    },
  },
};
const [Grid, { query }] = useVbenVxeGrid({
  formOptions,
  gridOptions,
});

const [Modal, modalApi] = useVbenModal({
  connectedComponent: ExtraModal,
});

const openModal = (isUpdate?: boolean, row?: AppDecorateInfo) => {
  modalApi.setData({
    isUpdate,
    reload: query,
    row,
  });
  modalApi.open();
};

const deleteDecorate = async (item: AppDecorateInfo) => {
  const dele = await deleteAppDecorateApi({ ids: item?.id });
  if (dele) {
    message.success('删除成功');
  } else {
    message.warning({
      content: '删除失败',
    });
  }
  query();
};
</script>
<template>
  <div class="p-2">
    <Grid>
      <template #toolbar-tools>
        <Button
          type="primary"
          @click="openModal()"
          v-access:code="['app:identity-nameplate:save']"
        >
          新增装扮
        </Button>
      </template>
      <template #action="{ row }">
        <Button
          key="list-app-identity-nameplate-update"
          class="anticon"
          type="link"
          @click="openModal(true, row)"
          v-access:code="['app:identity-nameplate:update']"
        >
          编辑
        </Button>
        <Popconfirm
          cancel-text="否"
          ok-text="是"
          title="确认删除吗？"
          @cancel="() => {}"
          @confirm="deleteDecorate(row)"
          v-if="false"
        >
          <Button
            key="list-app-identity-nameplate-delete"
            class="anticon"
            type="link"
            danger
            v-access:code="['app:identity-nameplate:delete']"
          >
            删除
          </Button>
        </Popconfirm>
      </template>
    </Grid>
    <Modal />
  </div>
</template>

<style scoped lang="less">
.anticon {
  font-weight: 550;
  font-size: 15px;
}
</style>
