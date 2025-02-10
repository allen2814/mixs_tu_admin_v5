<script lang="ts" setup>
import type { AlbumSound } from '../typings';

import type { VxeGridProps } from '#/adapter/vxe-table';

import { ref } from 'vue';

import { useVbenDrawer } from '@vben/common-ui';
// import { deleteAudioApi, getAudioList } from '#/api/albums/album';

import { Button, message, Popconfirm } from 'ant-design-vue';

import { useVbenVxeGrid } from '#/adapter/vxe-table';
import { deleteSoundApi, getSoundListApi } from '#/api';

import { soundColumns } from '../tableData';

const data = ref<{ album_id?: number }>({
  album_id: 0,
});
const gridOptions: VxeGridProps<AlbumSound> = {
  columns: soundColumns,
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
const deleteSound = async (row: AlbumSound) => {
  const res = await deleteSoundApi({ ids: row.album_sound_id });
  if (res) {
    message.success('删除成功');
  } else {
    message.warning({
      content: '删除失败',
    });
  }
  reload();
};
const openModal = (type: string) => {
  // eslint-disable-next-line no-console
  console.log(type);
  // drawerApi.open({
  //   data,
  //   type,
  // });
};
</script>
<template>
  <Drawer title="音频管理" class="w-[70%]" destroy-on-close size="large">
    <template #extra>
      <Button
        style="margin-right: 40px"
        type="primary"
        @click="openModal('create')"
      >
        <PlusOutlined /> 上传音频
      </Button>
    </template>
    <div>
      <Grid>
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
          <Button key="list-update" class="anticon" type="link"> 编辑 </Button>
          <Popconfirm
            cancel-text="否"
            ok-text="是"
            title="确认删除吗？"
            @cancel="() => {}"
            @confirm="deleteSound(row)"
          >
            <Button class="anticon" type="link" danger> 删除 </Button>
          </Popconfirm>
        </template>
      </Grid>
    </div>
  </Drawer>
  <Modal />
</template>
<style scoped lang="less">
.anticon {
  font-weight: 550;
  font-size: 15px;
}
</style>
