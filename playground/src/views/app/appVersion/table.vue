<script setup lang="ts">
import type { VbenFormProps } from '@vben/common-ui';

import type { AppVersionInfo } from './typings';

import type { VxeGridProps } from '#/adapter/vxe-table';

import { useVbenModal } from '@vben/common-ui';
import { downloadFileFromUrl } from '@vben/utils';

import { Button, message, Popconfirm } from 'ant-design-vue';

import { useVbenVxeGrid } from '#/adapter/vxe-table';
import { deleteAppVersionApi, getAppVersionListApi } from '#/api';
import { createTabTableReload, useActivatedReload } from '#/utils';

import ExtraModal from './component/modal.vue';
import { getFilterSchema } from './formData';
import { getColumns } from './tableData';

const props = defineProps<{
  appType: number; // 1: Android, 2: IOS
}>();

const formOptions: VbenFormProps = {
  collapsed: false,
  schema: getFilterSchema(props.appType),
  showCollapseButton: true,
  submitOnEnter: true,
};

const gridOptions: VxeGridProps<AppVersionInfo> = {
  columns: getColumns(props.appType),
  proxyConfig: {
    ajax: {
      query: async ({ page }, formValues) => {
        return await getAppVersionListApi({
          app_type: props.appType,
          orderBy: 'build_number',
          orderType: 'desc',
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

const openModal = (isUpdate?: boolean, row?: AppVersionInfo) => {
  modalApi.setData({
    appType: props.appType,
    isUpdate,
    reload: gridApi.query,
    row,
  });
  modalApi.open();
};

const deleteVersion = async (item: AppVersionInfo) => {
  const dele = await deleteAppVersionApi({ ids: item?.build_number });
  if (dele) {
    message.success('删除成功');
  } else {
    message.warning({
      content: '删除失败',
    });
  }
  gridApi.query();
};

const downloadFile = async (row: AppVersionInfo) => {
  const source = Array.isArray(row.url) ? row.url[0] : '';
  downloadFileFromUrl({
    fileName: `bunnyu_V${row.version}_${row.app_type}.apk`,
    source: source as string,
    target: '_self',
  });
};

const reloadOnTabChange = createTabTableReload(gridApi, {
  onTabChange: () => {
    gridApi.setState({
      formOptions: {
        schema: getFilterSchema(props.appType),
      },
    });
  },
});
useActivatedReload(gridApi);

defineExpose({
  reload: gridApi.query,
  reloadOnTabChange,
});
</script>

<template>
  <Grid>
    <template #toolbar-tools>
      <Button
        type="primary"
        @click="openModal()"
        v-access:code="['setting:app:save']"
      >
        创建版本
      </Button>
    </template>
    <template #action="{ row }">
      <Button
        v-if="props.appType === 1"
        key="list-app-version-download"
        class="anticon"
        type="link"
        @click="downloadFile(row)"
      >
        下载
      </Button>
      <Button
        key="list-app-version-update"
        class="anticon"
        type="link"
        @click="openModal(true, row)"
        v-access:code="['setting:app:update']"
      >
        编辑
      </Button>
      <Popconfirm
        cancel-text="否"
        ok-text="是"
        title="确认删除吗？"
        @cancel="() => {}"
        @confirm="deleteVersion(row)"
      >
        <Button
          key="list-app-version-delete"
          class="anticon"
          type="link"
          danger
          v-access:code="['setting:app:delete']"
        >
          删除
        </Button>
      </Popconfirm>
    </template>
  </Grid>
  <Modal />
</template>

<style scoped lang="less">
.anticon {
  font-weight: 550;
  font-size: 15px;
}
</style>
