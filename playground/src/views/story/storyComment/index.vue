<script setup lang="ts">
import type { StoryCommentInfo } from './typings';

import type { VbenFormProps } from '#/adapter/form';
import type { VxeGridProps } from '#/adapter/vxe-table';

import { computed } from 'vue';

import { useAccess } from '@vben/access';

import { Button, Card, message, Popconfirm } from 'ant-design-vue';

import { useVbenVxeGrid } from '#/adapter/vxe-table';
import { deleteStoryCommentApi, getStoryCommentListApi } from '#/api';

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
  return columns(init);
});

const gridOptions: VxeGridProps<StoryCommentInfo> = {
  columns: gridColumns.value,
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
const [Grid, { query }] = useVbenVxeGrid({ formOptions, gridOptions });

function init() {
  query();
}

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
  init();
};
</script>

<template>
  <div class="p-2">
    <Card title="评论列表">
      <Grid>
        <template #action="{ row }">
          <Popconfirm
            cancel-text="否"
            ok-text="是"
            title="确认删除吗？"
            @cancel="() => {}"
            @confirm="deleteComment(row)"
          >
            <Button
              key="list-story-comment-delete"
              class="anticon"
              type="link"
              danger
              v-access:code="['social:story:comment:delete']"
            >
              删除
            </Button>
          </Popconfirm>
        </template>
      </Grid>
    </Card>
    <Modal />
  </div>
</template>

<style scoped lang="less">
.anticon {
  font-weight: 550;
  font-size: 15px;
}
</style>
