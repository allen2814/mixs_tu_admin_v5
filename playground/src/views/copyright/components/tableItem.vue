<script setup lang="ts">
import type { CopyrightInfo } from './typings';

import type { VxeGridProps } from '#/adapter/vxe-table';

import { computed } from 'vue';

import { useVbenModal } from '@vben/common-ui';

import { Button } from 'ant-design-vue';

import { useVbenVxeGrid } from '#/adapter/vxe-table';
import { getCopyrightListApi } from '#/api';

import ExtraModal from './modal.vue';
import ReExtraModal from './reviewModal.vue';

const { activeKey, auth, column, getUrl, type, updateUrl } = defineProps<{
  activeKey: string;
  auth?: string[];
  column?: VxeGridProps['columns'];
  getUrl: string;
  type: number;
  updateUrl?: string;
}>();

const columnComputed = computed(() => {
  // 后续加故事时使用
  return column;
});
const gridOptions: VxeGridProps<CopyrightInfo> = {
  columns: columnComputed.value,
  proxyConfig: {
    ajax: {
      query: async ({ page }) => {
        const res = await getCopyrightListApi(
          {
            page: page.currentPage,
            pageSize: page.pageSize,
            show_type: activeKey,
          },
          getUrl,
        );
        return res;
      },
    },
  },
};
const [Grid, { query }] = useVbenVxeGrid({ gridOptions });

const [Modal, modalApi] = useVbenModal({
  connectedComponent: ExtraModal,
});

const [ReviewModal, reviewModalApi] = useVbenModal({
  connectedComponent: ReExtraModal,
});

const openReviewModal = (row: CopyrightInfo) => {
  reviewModalApi.setData({
    frameSrc: row.copyright_file,
    reload: query,
    row,
  });
  reviewModalApi.open();
};

const openModal = (row: CopyrightInfo) => {
  modalApi.setData({
    reload: query,
    row,
    type,
    updateUrl,
  });
  modalApi.open();
};
</script>

<template>
  <Grid>
    <template #action="{ row }">
      <Button
        key="list-copyright-review"
        class="anticon"
        type="link"
        :disabled="!row.copyright_file"
        @click="openReviewModal(row)"
        v-access:code="auth"
      >
        查看附件
      </Button>
      <Button
        key="list-copyright-update"
        class="anticon"
        type="link"
        @click="openModal(row)"
        v-access:code="auth"
      >
        编辑
      </Button>
    </template>
  </Grid>
  <Modal />
  <ReviewModal />
</template>
