<script lang="ts" setup>
import type { ComedyEpisodeRow } from '../typings';

import type { VxeGridProps } from '#/adapter/vxe-table';

import { nextTick, ref } from 'vue';

import { useVbenDrawer, useVbenModal } from '@vben/common-ui';
import { downloadFileFromUrl } from '@vben/utils';

import { Button, message, Popconfirm } from 'ant-design-vue';

import { useVbenVxeGrid } from '#/adapter/vxe-table';
import { deleteComedyEpisodeApi, getComedyEpisodeListApi } from '#/api';
import AudioPreviewModal from '#/views/album/albumAlbum/component/audioPreviewModal.vue';

import {
  episodeFilesToPreviewInfo,
  getComedyEpisodePrimaryFileUrl,
  normalizeEpisodeFiles,
} from '../episodeFiles';
import { episodeColumns } from '../episodeTableData';
import EpisodeModal from './episodeModal.vue';

/** 与音频管理预览一致：1 音频 / 2 视频（按 URL 路径后缀判断，支持多级路径如 /a/b/c.mp4） */
function episodeFileSoundType(url: string): number {
  const path = (url.split(/[?#]/)[0] ?? '').toLowerCase();
  if (/\.(?:mp4|webm|mov|m4v|mkv)$/i.test(path)) {
    return 2;
  }
  return 1;
}

const data = ref<{
  anime_id?: number;
  platformType?: string;
  reload?: () => void;
}>();

const gridOptions: VxeGridProps<ComedyEpisodeRow> = {
  columns: episodeColumns,
  proxyConfig: {
    ajax: {
      query: async ({ page }) => {
        if (!data.value?.anime_id) {
          return { pageInfo: { total: 0 }, items: [] };
        }
        const res = await getComedyEpisodeListApi({
          anime_id: data.value.anime_id,
          orderBy: 'id',
          orderType: 'desc',
          page: page.currentPage,
          pageSize: page.pageSize,
        });
        const items = res?.list ?? res?.items ?? [];
        const total =
          res?.total ??
          res?.pageInfo?.total ??
          (Array.isArray(items) ? items.length : 0);
        return { pageInfo: { total }, items };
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
      nextTick(() => query());
    }
  },
});

const [EpisodeModalComp, episodeModalApi] = useVbenModal({
  connectedComponent: EpisodeModal,
});

const [AudioPreviewModalComp, audioPreviewModalApi] = useVbenModal({
  connectedComponent: AudioPreviewModal,
});

const openAudioPreviewModal = (row: ComedyEpisodeRow) => {
  const items = normalizeEpisodeFiles(row);
  if (items.length === 0) {
    message.warning('暂无素材');
    return;
  }
  const info = episodeFilesToPreviewInfo(items);
  const primaryUrl = info.url ?? items[0]?.file_url;
  if (!primaryUrl) {
    message.warning('暂无有效地址');
    return;
  }
  audioPreviewModalApi
    .setData({
      info,
      sound_type: episodeFileSoundType(primaryUrl),
    })
    .open();
};

const openModal = (isUpdate?: boolean, row?: ComedyEpisodeRow) => {
  if (!data.value?.anime_id) return;
  episodeModalApi.setData({
    anime_id: data.value.anime_id,
    isUpdate,
    reload: query,
    row,
  });
  episodeModalApi.open();
};

const deleteEpisode = async (row: ComedyEpisodeRow) => {
  try {
    await deleteComedyEpisodeApi({ ids: String(row.id) });
    message.success('删除成功');
    query();
  } catch {
    message.warning('删除失败');
  }
};

const downloadFile = (row: ComedyEpisodeRow) => {
  const url = getComedyEpisodePrimaryFileUrl(row);
  if (!url) {
    message.warning('暂无素材');
    return;
  }
  const name = row.title || `episode-${row.id}`;
  downloadFileFromUrl({ fileName: name, source: url })
    .then(() => message.success('开始下载'))
    .catch((error) => {
      console.error(error);
      message.error('下载失败');
    });
};
</script>

<template>
  <Drawer title="选集管理" class="w-[85%]" destroy-on-close>
    <div>
      <Grid>
        <template #toolbar-tools>
          <Button type="primary" @click="openModal(false)"> 新增选集 </Button>
        </template>
        <template #audio="{ row }">
          <div class="py-5">
            <Button
              style="color: #1890ff"
              type="link"
              @click="openAudioPreviewModal(row)"
            >
              查看
            </Button>
          </div>
        </template>
        <template #action="{ row }">
          <div>
            <Button class="anticon" type="link" @click="downloadFile(row)">
              下载
            </Button>
          </div>
          <div>
            <Button class="anticon" type="link" @click="openModal(true, row)">
              编辑
            </Button>
            <Popconfirm
              cancel-text="否"
              ok-text="是"
              title="确认删除该选集吗？"
              @cancel="() => {}"
              @confirm="deleteEpisode(row)"
            >
              <Button class="anticon" danger type="link"> 删除 </Button>
            </Popconfirm>
          </div>
        </template>
      </Grid>
    </div>
  </Drawer>
  <EpisodeModalComp />
  <AudioPreviewModalComp />
</template>

<style scoped lang="less">
.anticon {
  font-weight: 550;
  font-size: 15px;
}
</style>
