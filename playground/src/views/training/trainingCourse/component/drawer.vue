<script lang="ts" setup>
import type { TrainingCourseChapterInfo } from '../typings';

import type { VxeGridProps } from '#/adapter/vxe-table';

import { ref } from 'vue';

import { useVbenDrawer, useVbenModal } from '@vben/common-ui';

import { Button, message, Popconfirm } from 'ant-design-vue';

import { useVbenVxeGrid } from '#/adapter/vxe-table';
import {
  deleteTrainingCourseChapterApi,
  getTrainingCourseChapterListApi,
} from '#/api';

import { drawerColumns } from '../tableData';
import ChapterModal from './chapterModal.vue';

const data = ref<any>();
const gridOptions: VxeGridProps<TrainingCourseChapterInfo> = {
  columns: drawerColumns,
  proxyConfig: {
    ajax: {
      query: async ({ page }) => {
        return await getTrainingCourseChapterListApi({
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
  connectedComponent: ChapterModal,
});

const openModal = (isUpdate?: boolean, row?: TrainingCourseChapterInfo) => {
  modalApi.setData({
    course_id: data.value.row?.id,
    isUpdate,
    reload: query,
    row,
  });
  modalApi.open();
};
const deleteChapter = async (row: TrainingCourseChapterInfo) => {
  const res = await deleteTrainingCourseChapterApi({ ids: row.id });
  if (res) {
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
  <Drawer title="执行日志" class="w-[70%]" destroy-on-close>
    <div>
      <Grid>
        <template #toolbar-tools>
          <Button
            type="primary"
            @click="openModal(false)"
            v-access:code="['training:course:chapter:save']"
          >
            创建章节
          </Button>
        </template>
        <template #action="{ row }">
          <Button
            key="list-training-course-chapter-update"
            class="anticon"
            type="link"
            @click="openModal(true, row)"
            v-access:code="['training:course:chapter:update']"
          >
            编辑
          </Button>
          <Popconfirm
            cancel-text="否"
            ok-text="是"
            title="确认删除吗？"
            @cancel="() => {}"
            @confirm="deleteChapter(row)"
          >
            <Button
              key="list-training-course-chapter-delete"
              class="anticon"
              type="link"
              danger
              v-access:code="['training:course:chapter:delete']"
            >
              删除
            </Button>
          </Popconfirm>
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
