<script lang="ts" setup>
import type { AlbumSound, AlbumSpreadSoundInfo } from '../typings';

import type { VxeGridProps } from '#/adapter/vxe-table';

import { ref } from 'vue';

import { useAccess } from '@vben/access';
import { useVbenDrawer, useVbenModal } from '@vben/common-ui';

import { Button, Image, message, Popconfirm } from 'ant-design-vue';

import { useVbenVxeGrid } from '#/adapter/vxe-table';
import { deleteAlbumSpreadSoundApi, getAlbumSpreadSoundListApi } from '#/api';
import PreviewExtraModal from '#/views/components/previewModal.vue';

import { spreadColumns } from '../tableData';
import ExtraModal from './spreadModal.vue';

const { hasAccessByRoles } = useAccess();

const data = ref<any>();
const gridOptions: VxeGridProps<AlbumSound> = {
  columns: spreadColumns?.filter((it) => {
    if (
      hasAccessByRoles(['album:material:selectAudio']) &&
      it.field === 'spread_status'
    ) {
      return true;
    }
    return false;
  }),
  proxyConfig: {
    ajax: {
      query: async ({ page }) => {
        return await getAlbumSpreadSoundListApi({
          album_id: data.value.album_id,
          page: page.currentPage,
          pageSize: page.pageSize,
        });
      },
    },
  },
  showHeader: true,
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
const deleteSpreadSound = async (row: AlbumSpreadSoundInfo) => {
  const res = await deleteAlbumSpreadSoundApi({ ids: row.id });
  if (res) {
    message.success('删除成功');
  } else {
    message.warning({
      content: '删除失败',
    });
  }
  query();
};
const [Modal, modalApi] = useVbenModal({
  connectedComponent: ExtraModal,
});

const openModal = (isUpdate?: boolean, row?: AlbumSound) => {
  modalApi.setData({
    album_id: data.value?.album_id,
    isUpdate,
    reload: query,
    row,
  });
  modalApi.open();
};

const [PreviewModal, previewModalApi] = useVbenModal({
  connectedComponent: PreviewExtraModal,
});

const openPreviewModal = (row: AlbumSpreadSoundInfo) => {
  previewModalApi.setData({
    field: 'url',
    frameSrc: row.url,
  });
  previewModalApi.open();
};
</script>
<template>
  <Drawer title="素材推广" class="w-[60%]" destroy-on-close>
    <template #extra>
      <Button
        style="margin-right: 40px"
        type="primary"
        @click="openModal()"
        v-access:code="['album:material:save']"
      >
        上传素材
      </Button>
    </template>
    <div>
      <Grid>
        <template #audio="{ row }">
          <div class="py-5">
            <Image v-if="row.type === 1" :src="row?.url" class="max-h-20" />
            <audio
              v-else-if="row.type === 2"
              :src="row?.url"
              class="w-full"
              controls="true"
            ></audio>
            <video
              v-else-if="row.type === 3"
              :src="row?.url"
              class="h-32 w-full"
              controls="true"
            ></video>
            <Button
              v-else-if="row.type === 4 && row.url"
              type="link"
              @click="openPreviewModal(row)"
            >
              预览
            </Button>
          </div>
        </template>
        <template #action="{ row }">
          <Button
            key="list-album-spread-sound-update"
            class="anticon"
            type="link"
            @click="openModal(true, row)"
            v-access:code="['album:material:update']"
          >
            编辑
          </Button>
          <Popconfirm
            cancel-text="否"
            ok-text="是"
            title="确认删除吗？"
            @cancel="() => {}"
            @confirm="deleteSpreadSound(row)"
          >
            <Button
              key="list-album-spread-sound-delete"
              class="anticon"
              type="link"
              danger
              v-access:code="['album:material:delete']"
            >
              删除
            </Button>
          </Popconfirm>
        </template>
      </Grid>
    </div>
  </Drawer>
  <Modal />
  <PreviewModal />
</template>
<style scoped lang="less">
.anticon {
  font-weight: 550;
  font-size: 15px;
}
</style>
