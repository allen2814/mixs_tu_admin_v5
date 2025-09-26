<script lang="ts" setup>
import type { TrainingTakeorderInfo } from '../typings';

import type { VxeGridProps } from '#/adapter/vxe-table';

import { ref } from 'vue';

import { Page, useVbenDrawer, useVbenModal } from '@vben/common-ui';

import { Button, message, Popconfirm } from 'ant-design-vue';

import { useVbenVxeGrid } from '#/adapter/vxe-table';
import { deleteTrainingTagsApi, getTrainingTagsListApi } from '#/api';

import { tagsColumns } from '../tableData';
import ExtraModal from './modalTags.vue';

const data = ref<any>();

const gridOptions = ref<VxeGridProps<TrainingTakeorderInfo>>({
  columns: tagsColumns,
  height: 'auto',
  proxyConfig: {
    ajax: {
      query: async () => {
        const res = await getTrainingTagsListApi({
          audio_order_id: data.value?.row?.id,
        });
        return {
          pageInfo: {
            total: res?.total,
          },
          items: res.list,
        };
      },
    },
  },
  showHeader: true,
});

const [Grid, { query }] = useVbenVxeGrid({
  gridOptions: gridOptions as VxeGridProps<TrainingTakeorderInfo>,
});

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
    }
  },
});

const [Modal, modalApi] = useVbenModal({
  connectedComponent: ExtraModal,
});

const openModal = (row?: TrainingTakeorderInfo, isUpdate?: boolean) => {
  modalApi.setData({
    audio_order_id: data.value?.row?.id,
    isUpdate,
    reload: query,
    row,
  });
  modalApi.open();
};

const deleteTags = async (item: TrainingTakeorderInfo) => {
  const dele = await deleteTrainingTagsApi({ ids: item?.id });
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
  <Drawer title="标签" class="w-[60%]" destroy-on-close>
    <Page auto-content-height>
      <Grid>
        <template #toolbar-tools>
          <Button
            type="primary"
            @click="openModal(undefined, false)"
            v-access:code="['training:takeorder:tags:save']"
          >
            创建标签
          </Button>
        </template>
        <template #audio_url="{ row }">
          <audio :src="row.audio_url" controls="true"></audio>
        </template>
        <template #action="{ row }">
          <Button
            key="list-training-takeorder-tags-refresh"
            class="anticon"
            type="link"
            @click="openModal(row, true)"
          >
            编辑
          </Button>
          <Popconfirm
            cancel-text="否"
            ok-text="是"
            title="确认删除吗？"
            @cancel="() => {}"
            @confirm="deleteTags(row)"
          >
            <Button
              key="list-training-takeorder-tags-delete"
              class="anticon"
              type="link"
              danger
              v-access:code="['training:takeorder:tags:delete']"
            >
              删除
            </Button>
          </Popconfirm>
        </template>
      </Grid>
    </Page>
    <Modal />
  </Drawer>
</template>
<style scoped lang="less">
.anticon {
  font-weight: 550;
  font-size: 15px;
}
</style>
