<script lang="ts" setup>
import type { AlbumSound } from '../typings';

import type { VxeGridProps } from '#/adapter/vxe-table';

import { computed, ref } from 'vue';

import { useAccess } from '@vben/access';
import { useVbenDrawer, useVbenModal } from '@vben/common-ui';
import { downloadFileFromUrl } from '@vben/utils';

import { Button, message, Popconfirm } from 'ant-design-vue';

import { useVbenVxeGrid } from '#/adapter/vxe-table';
import { deleteAlbumSoundApi, getAlbumSoundListApi } from '#/api';
import EditableSort from '#/views/components/editableSort.vue';
import PreviewExtraModal from '#/views/components/previewModal.vue';

import { soundColumns } from '../tableData';
import AudioPreviewModal from './audioPreviewModal.vue';
import QualityModal from './qualityModal.vue';
import ReuseSoundModal from './reuseSoundModal.vue';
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
        if (!data.value?.album_id) {
          return { total: 0, items: [] };
        }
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
    data.value?.reload?.();
    drawerApi.close();
  },
  onConfirm() {
    data.value?.reload?.();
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

const [QualityModalComponent, qualityModalApi] = useVbenModal({
  connectedComponent: QualityModal,
});

const [ReuseSoundModalComponent, reuseSoundModalApi] = useVbenModal({
  connectedComponent: ReuseSoundModal,
});

const [AudioPreviewModalComponent, audioPreviewModalApi] = useVbenModal({
  connectedComponent: AudioPreviewModal,
});

const openAudioPreviewModal = (row: AlbumSound) => {
  audioPreviewModalApi
    .setData({
      info: {
        lrc_url: row.info?.lrc_url,
        url: row.info?.url,
        url_flac: row.info?.url_flac,
        url_mp3_higher: row.info?.url_mp3_higher,
        url_mp3_normal: row.info?.url_mp3_normal,
      },
      sound_type: row.sound_type,
    })
    .open();
};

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
  if (!data.value?.album_id) {
    return;
  }
  modalApi.setData({
    album_id: data.value.album_id,
    isUpdate,
    reload: query,
    row,
  });
  modalApi.open();
};

const platformComputed = computed(() => {
  return data.value?.platformType === '2';
});

const openReuseSoundModal = () => {
  if (!data.value?.album_id) {
    return;
  }
  reuseSoundModalApi.setData({
    album_id: data.value.album_id,
    reload: query,
  });
  reuseSoundModalApi.open();
};

/** 地址后缀为 m3u8 时不可下载 */
function isM3u8Url(url: string): boolean {
  try {
    const pathname = new URL(url, window.location.origin).pathname;
    return pathname.toLowerCase().endsWith('.m3u8');
  } catch {
    return url.toLowerCase().endsWith('.m3u8');
  }
}

const downloadSound = (row: AlbumSound) => {
  // 检查是否有可用的品质选项
  const hasFlac = row.info?.url_flac;
  const hasHigher = row.info?.url_mp3_higher;
  const hasNormal = row.info?.url_mp3_normal;

  if (!hasFlac && !hasHigher && !hasNormal) {
    message.warning('暂无可下载的品质选项');
    return;
  }

  // 如果只有一个品质选项，直接下载
  const availableCount = [hasFlac, hasHigher, hasNormal].filter(Boolean).length;
  if (availableCount === 1) {
    const url = hasFlac || hasHigher || hasNormal;
    if (url && isM3u8Url(url)) {
      message.warning('m3u8 流媒体地址不支持下载');
      return;
    }
    downloadFileFromUrl({
      fileName: row.info.name,
      source: url!,
    })
      .then(() => {
        message.success('下载成功');
      })
      .catch((error) => {
        console.error('Download failed:', error);
        message.error(`下载失败: ${(error as Error).message}`);
      });
    return;
  }

  // 多个品质选项，显示选择弹窗
  qualityModalApi.setData({
    fileName: row.info.name,
    qualityUrls: {
      url_flac: row.info?.url_flac,
      url_mp3_higher: row.info?.url_mp3_higher,
      url_mp3_normal: row.info?.url_mp3_normal,
    },
  });
  qualityModalApi.open();
};
</script>
<template>
  <Drawer title="音频管理" class="w-[85%]" destroy-on-close>
    <div>
      <Grid>
        <template #toolbar-tools>
          <Button
            style="margin-right: 10px"
            @click="openReuseSoundModal()"
            v-access:code="['album:audio:save']"
          >
            复用音频
          </Button>
          <Button
            type="primary"
            @click="openModal()"
            v-access:code="['album:audio:save']"
          >
            上传音频
          </Button>
        </template>
        <template #audio="{ row }">
          <div class="py-5">
            <Button
              type="link"
              @click="openAudioPreviewModal(row)"
              style="color: #1890ff"
            >
              查看
            </Button>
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
          <div>
            <Button
              key="list-album-sound-download"
              class="anticon"
              type="link"
              @click="downloadSound(row)"
              v-access:code="['album:audio:download']"
            >
              下载
            </Button>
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
          </div>
          <div>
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
          </div>
        </template>
      </Grid>
    </div>
  </Drawer>
  <ReviewModal />
  <PreviewModal />
  <QualityModalComponent />
  <ReuseSoundModalComponent />
  <AudioPreviewModalComponent />
  <Modal />
</template>
<style scoped lang="less">
.anticon {
  font-weight: 550;
  font-size: 15px;
}
</style>
