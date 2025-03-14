<script setup lang="ts">
import type { VbenFormProps } from '@vben/common-ui';

import type { MusicRecCategory, MusicRecInfo } from './typings';

import type { VxeGridProps } from '#/adapter/vxe-table';

import { onMounted, ref } from 'vue';

import { useVbenModal } from '@vben/common-ui';

import { Button, Card, message, Popconfirm } from 'ant-design-vue';

import { useVbenVxeGrid } from '#/adapter/vxe-table';
import {
  deleteMusicRecApi,
  getMusicRecCategoryListApi,
  getMusicRecListApi,
} from '#/api';

import ExtraModal from './component/modal.vue';
import { filterSchema } from './formData';
import { columns } from './tableData';

const activeKey = ref<string>('1');
const categoryList = ref<MusicRecCategory[]>([]);
const whMap = ref<any>({});

function handleTabChange(e: string) {
  activeKey.value = e;
}
onMounted(async () => {
  const res = await getMusicRecCategoryListApi();
  if (Array.isArray(res)) {
    categoryList.value = res.map((it) => {
      whMap.value[it.id] = { height: it.height, width: it.width };
      return {
        height: it.height,
        key: it.id,
        tab: it.name,
        width: it.width,
      };
    });
  }
});

const formOptions: VbenFormProps = {
  collapsed: false,
  schema: filterSchema,
  showCollapseButton: true,
  submitOnEnter: true,
};

const gridOptions: VxeGridProps<MusicRecInfo> = {
  columns,
  proxyConfig: {
    ajax: {
      query: async ({ page }, formValues) => {
        return await getMusicRecListApi({
          category: activeKey.value,
          orderBy: 'id',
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

const openModal = (isUpdate?: boolean, row?: MusicRecInfo) => {
  modalApi.setData({
    activeKey,
    categoryList: categoryList.value,
    isUpdate,
    reload: query,
    row,
  });
  modalApi.open();
};

const deleteRec = async (item: MusicRecInfo) => {
  const dele = await deleteMusicRecApi({ ids: item?.id });
  if (dele) {
    message.success('删除成功');
  } else {
    message.warning({
      content: '删除失败',
    });
  }
  query();
};
</script>

<template>
  <div class="p-2">
    <Card
      :tab-list="categoryList"
      :active-tab-key="activeKey"
      @tab-change="handleTabChange"
    >
      <template #extra>
        <Button
          type="primary"
          @click="openModal()"
          v-access:code="['music:rec:save']"
        >
          创建推荐位
        </Button>
      </template>
      <Grid :key="activeKey">
        <template #action="{ row }">
          <Button
            key="list-music-rec-update"
            class="anticon"
            type="link"
            @click="openModal(true, row)"
            v-access:code="['music:rec:update']"
          >
            编辑
          </Button>
          <Popconfirm
            cancel-text="否"
            ok-text="是"
            title="确认删除吗？"
            @cancel="() => {}"
            @confirm="deleteRec(row)"
          >
            <Button
              key="list-music-rec-delete"
              class="anticon"
              type="link"
              danger
              v-access:code="['music:rec:delete']"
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
