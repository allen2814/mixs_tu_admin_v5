<script lang="ts" setup>
import type { AlbumInfo } from '../typings';

import type { VxeGridProps } from '#/adapter/vxe-table';

import { computed, ref } from 'vue';

import { useVbenDrawer } from '@vben/common-ui';
// import { deleteAudioApi, getAudioList } from '#/api/albums/album';

import { Button, Image, message, Popconfirm, Space } from 'ant-design-vue';

import { useVbenVxeGrid } from '#/adapter/vxe-table';
import { deleteSoundApi, getSoundListApi } from '#/api';

import { audioColumns } from '../data';

const data = ref<{ album_id?: number; reload?: any; type?: string }>({
  album_id: 0,
});
const gridOptions: VxeGridProps<AlbumInfo> = {
  columns: audioColumns,
  proxyConfig: {
    ajax: {
      query: async ({ page }) => {
        return await getSoundListApi({
          album_id: data.value.album_id,
          page: page.currentPage,
          pageSize: page.pageSize,
        });
      },
    },
  },
  rowStyle: { height: '60px' },
  showHeader: true,
};

const [Grid, { reload }] = useVbenVxeGrid({ gridOptions });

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

const titleMap = computed(() => {
  const { type } = data.value;
  return {
    create: '创建音频',
    edit: '编辑音频',
  }[type as string];
});
const deleteAudio = async (item: any = {}) => {
  const res = await deleteSoundApi({
    album_sound_id: item.album_sound_id,
  });
  if (res) {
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
  <Drawer
    :closable="false"
    :footer="false"
    :title="titleMap"
    class="w-[64%]"
    destroy-on-close
    size="large"
  >
    <template #extra>
      <Button
        style="border: 0"
        @click="
          data.reload?.();
          drawerApi.close();
        "
      >
        <Close style="font-size: 24px" />
      </Button>
    </template>
    <div>
      <Grid>
        <template #cover="{ row }">
          <div class="mx-auto flex items-center">
            <Image :src="row?.cover" height="40px" width="40px" />
          </div>
        </template>
        <template #audio="{ row }">
          <div class="py-5">
            <audio
              v-if="row.sound_type === 1"
              :src="row?.url"
              class="w-full"
              controls="true"
            ></audio>
            <video
              v-else
              :src="row?.url"
              class="h-32 w-full"
              controls="true"
            ></video>
          </div>
        </template>
        <template #action="{ row }">
          <Space>
            <Popconfirm
              cancel-text="否"
              ok-text="是"
              title="确认删除吗？"
              @cancel="() => {}"
              @confirm="
                () => {
                  deleteAudio(row);
                }
              "
            >
              <Button class="anticon" type="link" danger> 删除 </Button>
            </Popconfirm>
          </Space>
        </template>
      </Grid>
    </div>
  </Drawer>
  <Modal />
</template>
