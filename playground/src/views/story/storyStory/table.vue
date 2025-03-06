<script setup lang="ts">
import type { StoryInfo } from './typings';

import type { VbenFormProps } from '#/adapter/form';
import type { VxeGridProps } from '#/adapter/vxe-table';

import { computed } from 'vue';

import { useVbenModal } from '@vben/common-ui';

import { Button, message, Popconfirm, Tag } from 'ant-design-vue';

import { useVbenVxeGrid } from '#/adapter/vxe-table';
import { deleteStoryApi, getStoryListApi } from '#/api';
import EditableSort from '#/views/components/editableSort.vue';

import ExtraContentModal from './component/contentModal.vue';
import { filterSchema } from './formData';
import { columns } from './tableData';

const { platformType } = defineProps<{
  platformType: string;
}>();

const emit = defineEmits<{
  (e: 'openModal', isUpdate: boolean, row?: StoryInfo): void;
}>();
const gridColumns = computed(() => {
  return columns(platformType, init);
});
const formOptions: VbenFormProps = {
  collapsed: false,
  schema: filterSchema,
  showCollapseButton: true,
  submitOnEnter: true,
};

const gridOptions: VxeGridProps<StoryInfo> = {
  columns: gridColumns.value,
  proxyConfig: {
    ajax: {
      query: async ({ page }, formValues) => {
        return await getStoryListApi({
          orderBy: 'sort_order',
          orderType: 'asc',
          page: page.currentPage,
          pageSize: page.pageSize,
          platformType,
          ...formValues,
        });
      },
    },
  },
};

const [Grid, { reload }] = useVbenVxeGrid({ formOptions, gridOptions });

async function init() {
  reload();
}

const [ContentModal, modalApi] = useVbenModal({
  connectedComponent: ExtraContentModal,
});
const openModal = (row?: StoryInfo) => {
  modalApi.setData({
    reload,
    row,
  });
  modalApi.open();
};

const deleteStory = async (item: StoryInfo) => {
  const dele = await deleteStoryApi({ ids: item?.user_story_id });
  if (dele) {
    message.success('删除成功');
  } else {
    message.warning({
      content: '删除失败',
    });
  }
  init();
};

defineExpose({
  init,
});
</script>

<template>
  <div>
    <Grid>
      <template #edit_num="{ row }">
        <EditableSort
          :id="row.user_story_id"
          path="/social/story/update"
          field="sort_order"
          :query="reload"
          :row="row"
        />
      </template>
      <template #keywords="{ row }">
        <div v-if="row.keywords" class="whitespace-pre-wrap">
          <Tag
            v-for="(name, index) in row?.keywords?.split(',')"
            :key="index"
            color="#f9778e"
            class="!mr-2 mt-1"
          >
            {{ name }}
          </Tag>
        </div>
      </template>
      <template #action="{ row }">
        <Button
          v-if="platformType === '2'"
          key="list-story-review"
          class="anticon"
          type="text"
        >
          审核
        </Button>
        <Button
          key="list-story-content"
          class="anticon"
          type="text"
          @click="openModal(row)"
        >
          内容
        </Button>
        <Button
          key="list-story-update"
          class="anticon"
          type="text"
          @click="emit('openModal', true, row)"
        >
          编辑
        </Button>
        <Popconfirm
          cancel-text="否"
          ok-text="是"
          title="确认删除吗？"
          @cancel="() => {}"
          @confirm="deleteStory(row)"
        >
          <Button key="list-story-delete" class="anticon" type="text" danger>
            删除
          </Button>
        </Popconfirm>
      </template>
    </Grid>
    <ContentModal />
  </div>
</template>

<style scoped lang="less">
.anticon {
  font-weight: 550;
  font-size: 15px;
}
</style>
