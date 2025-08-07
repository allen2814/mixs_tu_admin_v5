<script setup lang="ts">
import type { TrainingCourseInfo } from './typings';

import type { VbenFormProps } from '#/adapter/form';
import type { VxeGridProps } from '#/adapter/vxe-table';

import { computed } from 'vue';

import { useAccess } from '@vben/access';
import { Page, useVbenDrawer, useVbenModal } from '@vben/common-ui';

import { Button, message, Popconfirm } from 'ant-design-vue';

import { useVbenVxeGrid } from '#/adapter/vxe-table';
import { deleteTrainingCourseApi, getTrainingCourseListApi } from '#/api';

import ExtraBatchDrawer from './component/batchDrawer.vue';
import ExtraDrawer from './component/drawer.vue';
import ExtraModal from './component/modal.vue';
import { filterSchema } from './formData';
import { columns } from './tableData';

const { hasAccessByCodes } = useAccess();

const formOptions: VbenFormProps = {
  collapsed: false,
  schema: filterSchema.filter((item) => {
    if (item.fieldName === 'user_id') {
      return hasAccessByCodes(['user:user:index']);
    }
    return true;
  }),
  showCollapseButton: true,
  submitOnEnter: true,
};

const gridColumns = computed(() => {
  return columns();
});

const gridOptions: VxeGridProps<TrainingCourseInfo> = {
  columns: gridColumns.value,
  height: 'auto',
  proxyConfig: {
    ajax: {
      query: async ({ page }, formValues) => {
        return await getTrainingCourseListApi({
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

const deleteCourse = async (item: TrainingCourseInfo) => {
  const dele = await deleteTrainingCourseApi({
    ids: item?.id,
  });
  if (dele) {
    message.success('删除成功');
  } else {
    message.warning({
      content: '删除失败',
    });
  }
  init();
};
const [Modal, modalApi] = useVbenModal({
  connectedComponent: ExtraModal,
});

const openModal = (isUpdate?: boolean, row?: any) => {
  modalApi.setData({
    isUpdate,
    reload: init,
    row,
  });
  modalApi.open();
};

const [Drawer, drawerApi] = useVbenDrawer({
  connectedComponent: ExtraDrawer,
});

const openDrawer = (row: TrainingCourseInfo) => {
  drawerApi.setData({
    row,
  });
  drawerApi.open();
};

const [BatchDrawer, batchDrawerApi] = useVbenDrawer({
  connectedComponent: ExtraBatchDrawer,
});

const openBatchDrawer = (row: TrainingCourseInfo) => {
  batchDrawerApi.setData({
    row,
  });
  batchDrawerApi.open();
};
</script>

<template>
  <div class="p-2">
    <Page auto-content-height>
      <Grid>
        <template #toolbar-tools>
          <Button
            type="primary"
            @click="openModal(false, null)"
            v-access:code="['training:course:save']"
          >
            创建课程
          </Button>
        </template>
        <template #action="{ row }">
          <Button
            key="list-training-course-batch"
            class="anticon"
            type="link"
            @click="openBatchDrawer(row)"
            v-access:code="['training:course:batch']"
          >
            批次
          </Button>
          <Button
            key="list-training-course-chapter"
            class="anticon"
            type="link"
            @click="openDrawer(row)"
            v-access:code="['training:course:chapter']"
          >
            章节
          </Button>
          <Button
            key="list-training-course-update"
            class="anticon"
            type="link"
            @click="openModal(true, row)"
            v-access:code="['training:course:update']"
          >
            编辑
          </Button>
          <Popconfirm
            cancel-text="否"
            ok-text="是"
            title="确认删除吗？"
            @cancel="() => {}"
            @confirm="deleteCourse(row)"
          >
            <Button
              key="list-training-course-delete"
              class="anticon"
              type="link"
              danger
              v-access:code="['training:course:delete']"
            >
              删除
            </Button>
          </Popconfirm>
        </template>
      </Grid>
    </Page>
    <Modal />
    <BatchDrawer />
    <Drawer />
  </div>
</template>

<style scoped lang="less">
.anticon {
  font-weight: 550;
  font-size: 15px;
}
</style>
