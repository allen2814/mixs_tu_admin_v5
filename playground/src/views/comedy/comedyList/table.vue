<script setup lang="ts">
import type { ComedyAnimeRow } from './typings';

import type { VbenFormProps } from '#/adapter/form';
import type { VxeGridProps } from '#/adapter/vxe-table';

import { computed } from 'vue';

import { useVbenDrawer, useVbenModal } from '@vben/common-ui';

import { Button, message, Popconfirm } from 'ant-design-vue';

import { useVbenVxeGrid } from '#/adapter/vxe-table';
import {
  deleteComedyAnimeApi,
  getAnimePromotionDetailApi,
  getComedyAnimeListApi,
  updateAnimePromotionApi,
} from '#/api';
import { createTabTableReload, useActivatedReload } from '#/utils';
import PromotionDiskModal from '#/views/common/promotion/promotionDiskModal.vue';

import EpisodeDrawer from './component/episodeDrawer.vue';
import ExtraModal from './component/modal.vue';
import { filterSchema } from './formData';
import { columns } from './tableData';

const props = defineProps<{
  platformType: string;
}>();

const gridColumns = computed(() => columns());

const formOptions: VbenFormProps = {
  collapsed: false,
  schema: filterSchema,
  showCollapseButton: true,
  submitOnEnter: true,
};

const gridOptions: VxeGridProps<ComedyAnimeRow> = {
  columns: gridColumns.value,
  proxyConfig: {
    ajax: {
      query: async ({ page }, formValues) => {
        return await getComedyAnimeListApi({
          orderBy: 'id',
          orderType: 'desc',
          page: page.currentPage,
          pageSize: page.pageSize,
          ...formValues,
          source: props.platformType,
        });
      },
    },
  },
};

const [Grid, gridApi] = useVbenVxeGrid({ formOptions, gridOptions });

const reloadOnTabChange = createTabTableReload(gridApi);
useActivatedReload(gridApi);

const [Modal, modalApi] = useVbenModal({
  connectedComponent: ExtraModal,
});
const openModal = (isUpdate?: boolean, row?: ComedyAnimeRow) => {
  modalApi.setData({
    isUpdate,
    platformType: props.platformType,
    reload: gridApi.query,
    row,
  });
  modalApi.open();
};

const [EpisodeDrawerComp, episodeDrawerApi] = useVbenDrawer({
  connectedComponent: EpisodeDrawer,
});
const openEpisodeDrawer = (id?: number) => {
  episodeDrawerApi.setData({
    anime_id: id,
    platformType: props.platformType,
    reload: gridApi.query,
  });
  episodeDrawerApi.open();
};

const [PromotionDiskModalComp, promotionDiskModalApi] = useVbenModal({
  connectedComponent: PromotionDiskModal,
});
const openPromotionDiskModal = (row: ComedyAnimeRow) => {
  promotionDiskModalApi.setData({
    entityId: row.id,
    getDetail: getAnimePromotionDetailApi,
    reload: gridApi.query,
    update: (
      body: {
        content: string;
        items: Array<{ code: string; key: number; url: string }>;
      },
      id: number,
    ) => updateAnimePromotionApi({ ...body, anime_id: id }),
  });
  promotionDiskModalApi.open();
};

const deleteAnime = async (item: ComedyAnimeRow) => {
  try {
    await deleteComedyAnimeApi({ ids: String(item.id) });
    message.success('删除成功');
    gridApi.query();
  } catch {
    message.warning('删除失败');
  }
};

defineExpose({
  reload: gridApi.query,
  reloadOnTabChange,
});
</script>

<template>
  <div>
    <Grid>
      <template #toolbar-tools>
        <Button type="primary" @click="openModal(false)"> 创建漫剧 </Button>
      </template>
      <template #action="{ row }">
        <Button class="anticon" type="text" @click="openEpisodeDrawer(row.id)">
          选集管理
        </Button>
        <Button class="anticon" type="text" @click="openModal(true, row)">
          编辑
        </Button>
        <Button
          class="anticon"
          type="text"
          @click="openPromotionDiskModal(row)"
        >
          推广网盘编辑
        </Button>
        <Popconfirm
          cancel-text="否"
          ok-text="是"
          title="确认删除吗？"
          @cancel="() => {}"
          @confirm="deleteAnime(row)"
        >
          <Button class="anticon" danger type="text"> 删除 </Button>
        </Popconfirm>
      </template>
    </Grid>
    <EpisodeDrawerComp />
    <PromotionDiskModalComp />
    <Modal />
  </div>
</template>

<style scoped lang="less">
.anticon {
  font-weight: 550;
  font-size: 15px;
}
</style>
