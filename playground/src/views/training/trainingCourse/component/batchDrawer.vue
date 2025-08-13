<script lang="ts" setup>
import type { TrainingCourseBatchInfo } from '../typings';

import type { VxeGridProps } from '#/adapter/vxe-table';

import { ref } from 'vue';

import { Page, useVbenDrawer, useVbenModal } from '@vben/common-ui';

import { Button, Table } from 'ant-design-vue';

import { useVbenVxeGrid } from '#/adapter/vxe-table';
import { getTrainingCourseBatchListApi } from '#/api';

import { batchChapterColumns, batchColumns } from '../tableData';
import BatchModal from './batchModal.vue';
import ExtraStudentModal from './studentModal.vue';

const data = ref<any>();

const gridOptions: VxeGridProps<TrainingCourseBatchInfo> = {
  columns: batchColumns,
  height: 'auto',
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

const [StudentModal, studentModalApi] = useVbenModal({
  connectedComponent: ExtraStudentModal,
});

const openStudentModal = (row?: TrainingCourseBatchInfo) => {
  studentModalApi.setData({
    reload: query,
    row,
  });
  studentModalApi.open();
};
</script>
<template>
  <Drawer title="批次" class="w-[75%]" destroy-on-close>
    <Page auto-content-height>
      <Grid>
        <template #toolbar-tools>
          <Button type="primary" @click="openModal(false)"> 创建批次 </Button>
        </template>
        <template #expand_content="{ row }">
          <div class="expand-wrapper">
            <Table
              :columns="batchChapterColumns"
              :data-source="row.children"
              row-key="id"
            />
          </div>
        </template>
        <template #action="{ row }">
          <Button
            key="list-training-course-batch-student"
            class="anticon"
            type="link"
            @click="openStudentModal(row)"
          >
            学员管理
          </Button>
          <Button
            key="list-training-course-batch-update"
            class="anticon"
            type="link"
            @click="openModal(true, row)"
          >
            编辑
          </Button>
        </template>
      </Grid>
      <Modal />
      <StudentModal />
    </Page>
  </Drawer>
</template>
<style scoped lang="less">
.anticon {
  font-weight: 550;
  font-size: 15px;
}
.expand-wrapper {
  padding: 16px;
}
</style>
