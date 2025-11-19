<script setup lang="ts">
import type { AlbumHeatInfo } from './typings';

import type { VbenFormProps } from '#/adapter/form';
import type { VxeGridProps } from '#/adapter/vxe-table';

import { Page, useVbenModal } from '@vben/common-ui';

import { Button, Popover } from 'ant-design-vue';

import { useVbenVxeGrid } from '#/adapter/vxe-table';
import { getAlbumHeatListApi } from '#/api/album/albumHeat';
import { useActivatedReload } from '#/utils';

import ExtraModal from './component/modal.vue';
import { filterSchema } from './formData';
import { columns } from './tableData';

const { isCommercial } = defineProps<{
  isCommercial: string;
}>();

const formOptions: VbenFormProps = {
  collapsed: false,
  schema: filterSchema,
  showCollapseButton: true,
  submitOnEnter: true,
};

const gridOptions: VxeGridProps<AlbumHeatInfo> = {
  columns,
  height: 'auto',
  proxyConfig: {
    ajax: {
      query: async ({ page }, formValues) => {
        return await getAlbumHeatListApi({
          is_commercial: isCommercial,
          orderBy: 'heat_value',
          orderType: 'descend',
          page: page.currentPage,
          pageSize: page.pageSize,
          ...formValues,
        });
      },
    },
  },
};

const [Grid, gridApi] = useVbenVxeGrid({ formOptions, gridOptions });

const [Modal, modalApi] = useVbenModal({
  connectedComponent: ExtraModal,
});

const openModal = (isUpdate?: boolean, row?: AlbumHeatInfo) => {
  modalApi.setData({
    isUpdate,
    reload: gridApi.query,
    row,
  });
  modalApi.open();
};

// 组件激活时（keep-alive 切换回来时）重新请求数据
useActivatedReload(gridApi);
</script>

<template>
  <div class="p-2">
    <Page auto-content-height>
      <Grid>
        <template #heatValue="{ row = {} }">
          <Popover trigger="hover">
            <template #content>
              <p>初始值：{{ row.initial_value ?? '--' }}</p>
              <p>最低值：{{ row.minimum_value ?? '--' }}</p>
              <p>衰减系数：{{ row.decay_coefficient?.toFixed?.(4) ?? '--' }}</p>
            </template>
            <a class="font-medium">{{ row.heat_value?.toFixed?.(2) }}w</a>
          </Popover>
        </template>
        <template #action="{ row }">
          <Button
            key="list-story-update"
            class="anticon"
            type="link"
            @click="openModal(true, row)"
            v-access:code="['rank:album:update']"
          >
            编辑热度值
          </Button>
        </template>
      </Grid>
    </Page>
    <Modal />
  </div>
</template>

<style scoped lang="less">
.anticon {
  font-weight: 550;
  font-size: 15px;
}
</style>
