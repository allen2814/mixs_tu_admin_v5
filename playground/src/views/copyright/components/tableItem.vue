<script setup lang="ts">
import type { VbenFormProps } from '@vben/common-ui';

import type { CopyrightInfo, CopyrightProps } from './typings';

import type { VxeGridProps } from '#/adapter/vxe-table';

import { computed, ref } from 'vue';

import { Page, useVbenModal } from '@vben/common-ui';

import { Button, message, Popconfirm, Textarea } from 'ant-design-vue';

import { useVbenVxeGrid } from '#/adapter/vxe-table';
import { deleteAlbumApi, getCopyrightListApi } from '#/api';
import { useActivatedReload } from '#/utils';
import PreviewExtraModal from '#/views/components/previewModal.vue';

import { filterSchema } from '../formData';
import CreatorExtraModal from './creatorModal.vue';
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

const description = ref('');

const columnComputed = computed(() => {
  // 后续加故事时使用
  return column(init)?.filter((item: any) => {
    if (item.field === 'status') {
      return activeKey !== '1';
    }
    if (item.field === 'creator_info') {
      return platformType === '2';
    }
    return item;
  });
});
const gridOptions: VxeGridProps<CopyrightInfo> = {
  columns: columnComputed.value,
  height: 'auto',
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
const [Grid, gridApi] = useVbenVxeGrid({ formOptions, gridOptions });

// 组件激活时（keep-alive 切换回来时）重新请求数据
useActivatedReload(gridApi);

function init() {
  gridApi.query();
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

const [CreatorModal, creatorModalApi] = useVbenModal({
  connectedComponent: CreatorExtraModal,
});

const openCreatorModal = (row: CopyrightInfo) => {
  creatorModalApi.setData({
    reload: gridApi.query,
    row,
  });
  creatorModalApi.open();
};

const openPreviewModal = (row: CopyrightInfo) => {
  previewModalApi.setData({
    frameSrc: row.copyright_file,
    reload: gridApi.query,
    row,
  });
  previewModalApi.open();
};

const openModal = (isUpdate: boolean, row: CopyrightInfo) => {
  modalApi.setData({
    createUrl,
    isUpdate,
    reload: gridApi.query,
    row,
    type,
    updateUrl,
  });
  modalApi.open();
};

const openCopyModal = (row: CopyrightInfo) => {
  modalApi.setData({
    createUrl,
    isUpdate: false,
    reload: gridApi.query,
    row,
    type,
    updateUrl,
  });
  modalApi.open();
};
const openNameModal = (row: CopyrightInfo) => {
  nameModalApi.setData({
    reload: gridApi.query,
    row,
  });
  nameModalApi.open();
};

const deleteCopyright = async (row: CopyrightInfo) => {
  try {
    await deleteAlbumApi({ ids: row?.type_id, remark: description.value });
    message.success('删除成功');
  } catch {
    message.warning({
      content: '删除失败',
    });
  } finally {
    description.value = '';
    gridApi.query();
  }
};
</script>

<template>
  <Page auto-content-height>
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
          style="color: #2ac2d2"
        >
          编辑版权
        </Button>
        <Button
          key="list-copyright-review"
          class="anticon"
          type="link"
          :disabled="
            !row.copyright_file || !row.copyright_file.includes('http')
          "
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
        <Button
          key="list-copyright-review"
          class="anticon"
          type="link"
          @click="openCopyModal(row)"
          v-access:code="auth?.[0]"
          style="color: #ff7f00"
        >
          复制版权
        </Button>
        <Button
          key="list-copyright-creator"
          class="anticon"
          type="link"
          @click="openCreatorModal(row)"
          v-access:code="auth?.[2]"
          style="color: #8b814c"
        >
          关联创作者
        </Button>
        <Popconfirm
          cancel-text="否"
          ok-text="是"
          @cancel="() => {}"
          title="确认删除吗？"
          @confirm="deleteCopyright(row)"
        >
          <template #description>
            <div class="flex items-center">
              <span class="w-20">备注：</span>
              <Textarea
                v-model:value="description"
                class="w-full"
                allow-clear
                :rows="3"
                show-count
              />
            </div>
          </template>
          <Button
            key="list-copyright-delete"
            class="anticon"
            type="link"
            danger
            v-access:code="['copyright:album:delete']"
          >
            删除
          </Button>
        </Popconfirm>
      </template>
    </Grid>
  </Page>
  <Modal />
  <PreviewModal />
  <NameModal />
  <CreatorModal />
</template>

<style scoped lang="less">
.anticon {
  font-size: 15px;
  font-weight: 550;
}
</style>
