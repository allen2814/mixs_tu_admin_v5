<script setup lang="ts">
import type { VbenFormProps } from '@vben/common-ui';

import type { StoryCommentInfo } from './typings';

import type { VxeGridProps } from '#/adapter/vxe-table';

import { useVbenModal } from '@vben/common-ui';

import { Button, Card, message, Popconfirm } from 'ant-design-vue';

import { useVbenVxeGrid } from '#/adapter/vxe-table';
import { deleteStoryCommentApi, getStoryCommentListApi } from '#/api';

import ExtraModal from './component/modal.vue';
import { filterSchema } from './formData';
import { columns } from './tableData';

const formOptions: VbenFormProps = {
  collapsed: false,
  schema: filterSchema,
  showCollapseButton: true,
  submitOnEnter: true,
};

const gridOptions: VxeGridProps<StoryCommentInfo> = {
  columns,
  proxyConfig: {
    ajax: {
      query: async ({ page }, formValues) => {
        return await getStoryCommentListApi({
          orderBy: 'user_story_comment_id',
          orderType: 'desc',
          page: page.currentPage,
          pageSize: page.pageSize,
          show_user: true,
          ...formValues,
        });
      },
    },
  },
};
const [Grid, { reload }] = useVbenVxeGrid({ formOptions, gridOptions });

const [Modal, modalApi] = useVbenModal({
  connectedComponent: ExtraModal,
});

const openModal = (isUpdate?: boolean, row?: StoryCommentInfo) => {
  modalApi.setData({
    isUpdate,
    reload,
    row,
  });
  modalApi.open();
};

const deleteComment = async (item: StoryCommentInfo) => {
  const dele = await deleteStoryCommentApi({
    ids: item?.user_story_comment_id,
  });
  if (dele) {
    message.success('删除成功');
  } else {
    message.warning({
      content: '删除失败',
    });
  }
  reload();
};
</script>

<template>
  <div class="p-2">
    <Card title="评论列表">
      <template #extra>
        <Button type="primary" size="large" @click="openModal()">
          新增评论
        </Button>
        <Button size="large" class="ml-2" @click="openModal()">
          批量新增
        </Button>
      </template>
      <Grid>
        <template #action="{ row }">
          <Popconfirm
            cancel-text="否"
            ok-text="是"
            title="确认删除吗？"
            @cancel="() => {}"
            @confirm="deleteComment(row)"
          >
            <Button key="list-delete" class="anticon" type="link" danger>
              删除
            </Button>
          </Popconfirm>
        </template>
      </Grid>
    </Card>
    <Drawer />
    <Modal />
  </div>
</template>

<style scoped lang="less">
.anticon {
  font-weight: 550;
  font-size: 15px;
}
</style>
