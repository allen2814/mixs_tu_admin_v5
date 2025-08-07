<script lang="ts" setup>
import type {
  TrainingCourseBatchInfo,
  TrainingCourseChapterInfo,
} from '../typings';

import type { VxeGridProps } from '#/adapter/vxe-table';

import { ref } from 'vue';

import { useVbenDrawer, useVbenModal } from '@vben/common-ui';

import { Button } from 'ant-design-vue';

import { useVbenVxeGrid } from '#/adapter/vxe-table';
import { getTrainingCourseBatchListApi } from '#/api';

import { batchColumns } from '../tableData';
import BatchModal from './batchModal.vue';

const data = ref<any>();
const gridOptions: VxeGridProps<TrainingCourseChapterInfo> = {
  columns: batchColumns,
  proxyConfig: {
    ajax: {
      query: async ({ page }) => {
        return await getTrainingCourseBatchListApi({
          course_id: data.value.row?.id,
          page: page.currentPage,
          pageSize: page.pageSize,
        });
      },
    },
  },
};

const [Grid, { query }] = useVbenVxeGrid({ gridOptions });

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
      data.value = drawerApi.getData<Record<string, any>>();
    }
  },
});

const [Modal, modalApi] = useVbenModal({
  connectedComponent: BatchModal,
});

const openModal = (isUpdate?: boolean, row?: TrainingCourseBatchInfo) => {
  modalApi.setData({
    course_id: data.value.row?.id,
    isUpdate,
    reload: query,
    row,
  });
  modalApi.open();
};
</script>
<template>
  <Drawer title="批次" class="w-[70%]" destroy-on-close>
    <div>
      <Grid>
        <template #toolbar-tools>
          <Button
            type="primary"
            @click="openModal(false)"
            v-access:code="['training:course:batch:save']"
          >
            创建批次
          </Button>
        </template>
        <template #action="{ row }">
          <Button
            key="list-training-course-batch-update"
            class="anticon"
            type="link"
            @click="openModal(true, row)"
            v-access:code="['training:course:batch:update']"
          >
            编辑
          </Button>
        </template>
      </Grid>
      <Modal />
    </div>
  </Drawer>
</template>
<style scoped lang="less">
.anticon {
  font-weight: 550;
  font-size: 15px;
}
</style>
