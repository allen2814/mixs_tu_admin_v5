<script setup lang="ts">
import type { VbenFormProps } from '@vben/common-ui';

import type { CopyrightInfo, CopyrightProps } from './typings';

import type { VxeGridProps } from '#/adapter/vxe-table';

import { computed } from 'vue';

import { useVbenModal } from '@vben/common-ui';

import { Button } from 'ant-design-vue';

import { useVbenVxeGrid } from '#/adapter/vxe-table';
import { getCopyrightListApi } from '#/api';
import PreviewExtraModal from '#/views/components/previewModal.vue';

import { filterSchema } from '../formData';
import ExtraModal from './modal.vue';
import NameExtraModal from './nameModal.vue';

const {
  activeKey,
  auth,
  column,
  createUrl,
  getUrl,
  platformType,
  type,
  updateUrl,
} = defineProps<CopyrightProps>();

const formOptions: VbenFormProps = {
  collapsed: false,
  schema: filterSchema,
  showCollapseButton: true,
  submitOnEnter: true,
};

const columnComputed = computed(() => {
  // 后续加故事时使用
  return column(init)?.filter((item) => {
    if (item.field === 'status') {
      return activeKey !== '1';
    }
    return item;
  });
});
const gridOptions: VxeGridProps<CopyrightInfo> = {
  columns: columnComputed.value,
  proxyConfig: {
    ajax: {
      query: async ({ page }, formValues) => {
        const res = await getCopyrightListApi(
          {
            page: page.currentPage,
            pageSize: page.pageSize,
            platform_type: platformType,
            show_type: activeKey,
            ...formValues,
          },
          getUrl,
        );
        return res;
      },
    },
  },
};
const [Grid, { query }] = useVbenVxeGrid({ formOptions, gridOptions });

function init() {
  query();
}

const [Modal, modalApi] = useVbenModal({
  connectedComponent: ExtraModal,
});

const [PreviewModal, previewModalApi] = useVbenModal({
  connectedComponent: PreviewExtraModal,
});

const [NameModal, nameModalApi] = useVbenModal({
  connectedComponent: NameExtraModal,
});

const openPreviewModal = (row: CopyrightInfo) => {
  previewModalApi.setData({
    frameSrc: row.copyright_file,
    reload: query,
    row,
  });
  previewModalApi.open();
};

const openModal = (isUpdate: boolean, row: CopyrightInfo) => {
  modalApi.setData({
    createUrl,
    isUpdate,
    reload: query,
    row,
    type,
    updateUrl,
  });
  modalApi.open();
};
const openNameModal = (row: CopyrightInfo) => {
  nameModalApi.setData({
    reload: query,
    row,
  });
  nameModalApi.open();
};
</script>

<template>
  <Grid>
    <template #toolbar-tools>
      <Button
        class="mr-2"
        type="primary"
        @click="openModal(false, {} as CopyrightInfo)"
        size="large"
        v-access:code="auth?.[1]"
      >
        创建广播剧
      </Button>
    </template>
    <template #action="{ row }">
      <Button
        key="list-copyright-update"
        class="anticon"
        type="link"
        @click="openModal(true, row)"
        v-access:code="auth?.[0]"
        style="color: #cf1322"
      >
        编辑版权
      </Button>
      <Button
        key="list-copyright-review"
        class="anticon"
        type="link"
        :disabled="!row.copyright_file"
        @click="openPreviewModal(row)"
        v-access:code="auth?.[0]"
      >
        查看附件
      </Button>
      <Button
        key="list-copyright-review"
        class="anticon"
        type="link"
        @click="openNameModal(row)"
        v-access:code="auth?.[0]"
        style="color: #7546c9"
      >
        修改剧集名
      </Button>
    </template>
  </Grid>
  <Modal />
  <PreviewModal />
  <NameModal />
</template>

<style scoped lang="less">
.anticon {
  font-size: 15px;
  font-weight: 550;
}
</style>
