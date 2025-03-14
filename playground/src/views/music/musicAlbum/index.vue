<script setup lang="ts">
import type { VbenFormProps } from '@vben/common-ui';

import type { MusicAlbumInfo } from './typings';

import type { VxeGridProps } from '#/adapter/vxe-table';

import { useVbenModal } from '@vben/common-ui';

import { Button, Card, message, Popconfirm } from 'ant-design-vue';

import { useVbenVxeGrid } from '#/adapter/vxe-table';
import { deleteMusicAlbumApi, getMusicAlbumListApi } from '#/api';

import ExtraModal from './component/modal.vue';
import { filterSchema } from './formData';
import { columns } from './tableData';

const formOptions: VbenFormProps = {
  collapsed: false,
  schema: filterSchema,
  showCollapseButton: true,
  submitOnEnter: true,
};

const gridOptions: VxeGridProps<MusicAlbumInfo> = {
  columns,
  proxyConfig: {
    ajax: {
      query: async ({ page }, formValues) => {
        return await getMusicAlbumListApi({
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

const openModal = (isUpdate?: boolean, row?: MusicAlbumInfo) => {
  modalApi.setData({
    isUpdate,
    reload: query,
    row,
  });
  modalApi.open();
};

const deleteAlbum = async (item: MusicAlbumInfo) => {
  const dele = await deleteMusicAlbumApi({ ids: item?.id });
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
    <Card title="专辑列表">
      <template #extra>
        <Button
          type="primary"
          @click="openModal()"
          v-access:code="['music:album:save']"
        >
          创建专辑
        </Button>
      </template>
      <Grid>
        <template #action="{ row }">
          <Button
            key="list-music-album-update"
            class="anticon"
            type="link"
            @click="openModal(true, row)"
            v-access:code="['music:album:update']"
          >
            编辑
          </Button>
          <Popconfirm
            cancel-text="否"
            ok-text="是"
            title="确认删除吗？"
            @cancel="() => {}"
            @confirm="deleteAlbum(row)"
          >
            <Button
              key="list-music-album-delete"
              class="anticon"
              type="link"
              danger
              v-access:code="['music:album:delete']"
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
