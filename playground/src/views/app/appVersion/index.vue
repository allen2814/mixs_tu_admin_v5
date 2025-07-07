<script setup lang="ts">
import type { VbenFormProps } from '@vben/common-ui';

import type { AppVersionInfo } from './typings';

import type { VxeGridProps } from '#/adapter/vxe-table';

import { useVbenModal } from '@vben/common-ui';
import { downloadFileFromUrl } from '@vben/utils';

import { Button, Card, message, Popconfirm } from 'ant-design-vue';

import { useVbenVxeGrid } from '#/adapter/vxe-table';
import { deleteAppVersionApi, getAppVersionListApi } from '#/api';

import ExtraModal from './component/modal.vue';
import { filterSchema } from './formData';
import { columns } from './tableData';

const formOptions: VbenFormProps = {
  collapsed: false,
  schema: filterSchema,
  showCollapseButton: true,
  submitOnEnter: true,
};

const gridOptions: VxeGridProps<AppVersionInfo> = {
  columns,
  proxyConfig: {
    ajax: {
      query: async ({ page }, formValues) => {
        return await getAppVersionListApi({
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
const [Grid, { query }] = useVbenVxeGrid({ formOptions, gridOptions });

const [Modal, modalApi] = useVbenModal({
  connectedComponent: ExtraModal,
});

const openModal = (isUpdate?: boolean, row?: AppVersionInfo) => {
  modalApi.setData({
    isUpdate,
    reload: query,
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
  query();
};

const downloadFile = async (row: AppVersionInfo) => {
  const source = Array.isArray(row.url) ? row.url[0] : '';
  downloadFileFromUrl({
    fileName: `bunnyu_V${row.version}_${row.app_type}.apk`,
    source: source as string,
    target: '_self',
  });
};
</script>

<template>
  <div class="p-2">
    <Card title="版本列表">
      <template #extra>
        <Button
          type="primary"
          @click="openModal()"
          v-access:code="['setting:app:save']"
        >
          创建版本
        </Button>
      </template>
      <Grid>
        <template #action="{ row }">
          <Button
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
    </Card>
    <Modal />
  </div>
</template>

<style scoped lang="less">
.anticon {
  font-weight: 550;
  font-size: 15px;
}
</style>
