<script lang="ts" setup>
import type { AlbumSound } from '../typings';

import type { VxeGridProps } from '#/adapter/vxe-table';

import { computed, ref } from 'vue';

import { useAccess } from '@vben/access';
import { useVbenDrawer, useVbenModal } from '@vben/common-ui';

import { Button, message, Popconfirm } from 'ant-design-vue';

import { useVbenVxeGrid } from '#/adapter/vxe-table';
import { deleteAlbumSoundApi, getAlbumSoundListApi } from '#/api';
import EditableSort from '#/views/components/editableSort.vue';
import PreviewExtraModal from '#/views/components/previewModal.vue';

import { soundColumns } from '../tableData';
import ReviewExtraModal from './reviewModal.vue';
import ExtraModal from './soundModal.vue';

const { hasAccessByCodes } = useAccess();

const data = ref<any>();
const gridOptions: VxeGridProps<AlbumSound> = {
  columns: soundColumns?.filter((it) => {
    if (it.field === 'spread_status') {
      return hasAccessByCodes(['album:material:selectAudio']);
    }
    return true;
  }),
  proxyConfig: {
    ajax: {
      query: async ({ page }) => {
        return await getAlbumSoundListApi({
          album_id: data.value.album_id,
          orderBy: 'sort_order',
          orderType: 'asc',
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
const deleteSound = async (row: AlbumSound) => {
  const res = await deleteAlbumSoundApi({ ids: row.album_sound_id });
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

const [ReviewModal, reviewModalApi] = useVbenModal({
  connectedComponent: ReviewExtraModal,
});

const [PreviewModal, previewModalApi] = useVbenModal({
  connectedComponent: PreviewExtraModal,
});

const openPreviewModal = (row: AlbumSound) => {
  previewModalApi.setData({
    field: 'lrc_url',
    frameSrc: row.info.lrc_url,
  });
  previewModalApi.open();
};
const openReviewModal = (row: AlbumSound) => {
  reviewModalApi.setData({
    id: row.album_sound_id,
    path: '/album/audio/review',
    reload: query,
    row,
  });
  reviewModalApi.open();
};

const openModal = (isUpdate?: boolean, row?: AlbumSound) => {
  modalApi.setData({
    album_id: data.value.album_id,
    isUpdate,
    reload: query,
    row,
  });
  modalApi.open();
};

const platformComputed = computed(() => {
  return data.value.platformType === '2';
});
</script>
<template>
  <Drawer title="音频管理" class="w-[85%]" destroy-on-close>
    <template #extra>
      <Button
        style="margin-right: 40px"
        type="primary"
        @click="openModal()"
        v-access:code="['album:audio:save']"
      >
        上传音频
      </Button>
    </template>
    <div>
      <Grid>
        <template #audio="{ row }">
          <div class="py-5">
            <audio
              v-if="row.sound_type === 1"
              :src="row?.info?.url"
              class="w-full"
              controls="true"
            ></audio>
            <video
              v-else
              :src="row?.info?.url"
              class="h-32 w-full"
              controls="true"
            ></video>
          </div>
        </template>
        <template #preview="{ row }">
          <Button
            type="link"
            @click="openPreviewModal(row)"
            v-if="row.info?.lrc_url"
          >
            预览
          </Button>
        </template>
        <template #edit_num="{ row }">
          <EditableSort
            :access-code="['album:audio:update']"
            :id="row.album_sound_id"
            path="/album/audio/change/order"
            field="sort_order"
            :query="query"
            :row="row"
          />
        </template>
        <template #action="{ row }">
          <Button
            v-if="platformComputed"
            key="list-album-review"
            class="anticon"
            type="text"
            @click="openReviewModal(row)"
            :disabled="row.review !== 3"
            v-access:code="['album:album:review', 'album:album:update']"
          >
            {{ row.review === 3 ? '审核' : '已审核' }}
          </Button>
          <Button
            key="list-album-sound-update"
            class="anticon"
            type="link"
            @click="openModal(true, row)"
            v-access:code="['album:audio:update']"
          >
            编辑
          </Button>
          <Popconfirm
            cancel-text="否"
            ok-text="是"
            title="确认删除吗？"
            @cancel="() => {}"
            @confirm="deleteSound(row)"
          >
            <Button
              key="list-album-sound-delete"
              class="anticon"
              type="link"
              danger
              v-access:code="['album:audio:delete']"
            >
              删除
            </Button>
          </Popconfirm>
        </template>
      </Grid>
    </div>
  </Drawer>
  <ReviewModal />
  <PreviewModal />
  <Modal />
</template>
<style scoped lang="less">
.anticon {
  font-weight: 550;
  font-size: 15px;
}
</style>
