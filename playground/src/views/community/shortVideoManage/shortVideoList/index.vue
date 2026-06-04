<script setup lang="ts">
import type { ShortVideoInfo } from './typings';

import type { VbenFormProps } from '#/adapter/form';
import type { VxeGridProps } from '#/adapter/vxe-table';

import { Page, useVbenModal } from '@vben/common-ui';

import { Button, message, Popconfirm } from 'ant-design-vue';

import { useVbenVxeGrid } from '#/adapter/vxe-table';
import { deleteShortVideoApi, getShortVideoListApi } from '#/api';
import AudioPreviewModal from '#/views/album/albumAlbum/component/audioPreviewModal.vue';

import ExtraModal from './component/modal.vue';
import StatusModal from './component/statusModal.vue';
import { filterSchema } from './formData';
import { columns } from './tableData';

const formOptions: VbenFormProps = {
  collapsed: false,
  schema: filterSchema,
  showCollapseButton: true,
  submitOnEnter: true,
};

const gridOptions: VxeGridProps<ShortVideoInfo> = {
  columns,
  height: 'auto',
  proxyConfig: {
    ajax: {
      query: async ({ page, sort }, formValues) => {
        return await getShortVideoListApi({
          orderBy: sort.field ?? 'id',
          orderType: sort.order ?? 'desc',
          page: page.currentPage,
          pageSize: page.pageSize,
          ...formValues,
        });
      },
    },
    sort: true,
  },
  sortConfig: {
    defaultSort: { field: 'id', order: 'desc' },
    remote: true,
  },
};

const [Grid, { query }] = useVbenVxeGrid({ formOptions, gridOptions });

const [Modal, modalApi] = useVbenModal({
  connectedComponent: ExtraModal,
});

const [StatusModalComp, statusModalApi] = useVbenModal({
  connectedComponent: StatusModal,
});

const [AudioPreviewModalComp, audioPreviewModalApi] = useVbenModal({
  connectedComponent: AudioPreviewModal,
});

const openAudioPreviewModal = (row: ShortVideoInfo) => {
  if (!row.video_url) {
    message.warning('暂无视频');
    return;
  }
  audioPreviewModalApi
    .setData({
      info: { url: row.video_url },
      sound_type: 2,
    })
    .open();
};

const openModal = (isUpdate?: boolean, row?: ShortVideoInfo) => {
  modalApi.setData({
    isUpdate,
    reload: query,
    row,
  });
  modalApi.open();
};

const openStatusModal = (row: ShortVideoInfo) => {
  statusModalApi.setData({
    id: row.id,
    reload: query,
    row,
  });
  statusModalApi.open();
};

const del = async (item: ShortVideoInfo) => {
  const res = await deleteShortVideoApi({ ids: item?.id! });
  if (res) {
    message.success('删除成功');
  } else {
    message.warning({ content: '删除失败' });
  }
  query();
};
</script>

<template>
  <div class="p-2">
    <Page auto-content-height>
      <Grid>
        <template #toolbar-tools>
          <Button
            type="primary"
            @click="openModal()"
            v-access:code="['social:short:video:save']"
          >
            创建短视频
          </Button>
        </template>
        <template #video="{ row }">
          <Button
            v-if="row.video_url"
            type="link"
            @click="openAudioPreviewModal(row)"
          >
            查看
          </Button>
          <span v-else>-</span>
        </template>
        <template #action="{ row }">
          <Button class="anticon" type="link" @click="openStatusModal(row)">
            修改状态
          </Button>
          <Button
            class="anticon"
            type="link"
            @click="openModal(true, row)"
            v-access:code="['social:short:video:update']"
          >
            编辑
          </Button>
          <Popconfirm
            cancel-text="否"
            ok-text="是"
            title="确认删除吗？"
            @cancel="() => {}"
            @confirm="del(row)"
          >
            <Button class="anticon" type="link" danger> 删除 </Button>
          </Popconfirm>
        </template>
      </Grid>
    </Page>
    <Modal />
    <StatusModalComp />
    <AudioPreviewModalComp />
  </div>
</template>

<style scoped lang="less">
.anticon {
  font-weight: 550;
  font-size: 15px;
}
</style>
