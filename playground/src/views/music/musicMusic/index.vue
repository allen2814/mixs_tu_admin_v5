<script setup lang="ts">
import type { VbenFormProps } from '@vben/common-ui';

import type { MusicMusicInfo } from './typings';

import type { VxeGridProps } from '#/adapter/vxe-table';

import { useVbenModal } from '@vben/common-ui';

import { Button, Card, message, Popconfirm } from 'ant-design-vue';

import { useVbenVxeGrid } from '#/adapter/vxe-table';
import { deleteMusicMusicApi, getMusicMusicListApi } from '#/api';

import ExtraModal from './component/modal.vue';
import { filterSchema } from './formData';
import { columns } from './tableData';

const formOptions: VbenFormProps = {
  collapsed: false,
  schema: filterSchema,
  showCollapseButton: true,
  submitOnEnter: true,
};

const gridOptions: VxeGridProps<MusicMusicInfo> = {
  columns,
  proxyConfig: {
    ajax: {
      query: async ({ page }, formValues) => {
        return await getMusicMusicListApi({
          orderBy: 'created_at',
          orderType: 'desc',
          page: page.currentPage,
          pageSize: page.pageSize,
          ...formValues,
        });
      },
    },
  },
};
const [Grid, { query }] = useVbenVxeGrid({ formOptions, gridOptions });

const [Modal, modalApi] = useVbenModal({
  connectedComponent: ExtraModal,
});

const openModal = (isUpdate?: boolean, row?: MusicMusicInfo) => {
  modalApi.setData({
    isUpdate,
    reload: query,
    row,
  });
  modalApi.open();
};

const deleteMusic = async (item: MusicMusicInfo) => {
  const dele = await deleteMusicMusicApi({ ids: item?.id });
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
    <Card title="音乐列表">
      <template #extra>
        <Button
          type="primary"
          @click="openModal()"
          v-access:code="['music:audio:save']"
        >
          创建音乐
        </Button>
      </template>
      <Grid>
        <template #action="{ row }">
          <Button
            key="list-music-update"
            class="anticon"
            type="link"
            @click="openModal(true, row)"
            v-access:code="['music:audio:update']"
          >
            编辑
          </Button>
          <Popconfirm
            cancel-text="否"
            ok-text="是"
            title="确认删除吗？"
            @cancel="() => {}"
            @confirm="deleteMusic(row)"
          >
            <Button
              key="list-music-delete"
              class="anticon"
              type="link"
              danger
              v-access:code="['music:audio:delete']"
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
