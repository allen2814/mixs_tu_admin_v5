<script setup lang="ts">
import type { ComedyBarrageInfo } from './typings';

import type { VbenFormProps } from '#/adapter/form';
import type { VxeGridProps } from '#/adapter/vxe-table';

import { computed } from 'vue';

import { useAccess } from '@vben/access';
import { Page, useVbenModal } from '@vben/common-ui';

import { Avatar, Button, message, Popconfirm } from 'ant-design-vue';

import { useVbenVxeGrid } from '#/adapter/vxe-table';
import {
  deleteComedyBarrageApi,
  getComedyBarrageListApi,
  recoverComedyBarrageApi,
} from '#/api';

import ExtraModal from './component/modal.vue';
import { filterSchema } from './formData';
import { columns } from './tableData';

const { hasAccessByCodes } = useAccess();

const formOptions: VbenFormProps = {
  collapsed: false,
  schema: filterSchema.filter((item) => {
    if (item.fieldName === 'user_id') {
      return hasAccessByCodes(['user:user:index']);
    }
    return true;
  }),
  showCollapseButton: true,
  submitOnEnter: true,
};

const gridColumns = computed(() => {
  return columns(init);
});
const gridOptions: VxeGridProps<ComedyBarrageInfo> = {
  columns: gridColumns.value,
  height: 'auto',
  proxyConfig: {
    ajax: {
      query: async ({ page }, formValues) => {
        const res = await getComedyBarrageListApi({
          orderBy: 'id',
          orderType: 'desc',
          page: page.currentPage,
          pageSize: page.pageSize,
          show_user: true,
          ...formValues,
        });
        const raw = res as any;
        if (Array.isArray(raw)) {
          return {
            pageInfo: { total: raw.length },
            items: raw,
          };
        }
        const items = raw?.items ?? raw?.list ?? [];
        const total =
          raw?.pageInfo?.total ??
          raw?.total ??
          (Array.isArray(items) ? items.length : 0);
        return {
          pageInfo: { total },
          items,
        };
      },
    },
  },
};
const [Grid, { query }] = useVbenVxeGrid({ formOptions, gridOptions });

const [Modal, modalApi] = useVbenModal({
  connectedComponent: ExtraModal,
});

function init() {
  query();
}

const openModal = (isUpdate?: boolean, row?: ComedyBarrageInfo) => {
  modalApi.setData({
    isUpdate,
    reload: query,
    row,
  });
  modalApi.open();
};

const deleteBarrage = async (item: ComedyBarrageInfo) => {
  const dele = await deleteComedyBarrageApi({ ids: String(item?.id) });
  if (dele) {
    message.success('删除成功');
  } else {
    message.warning({
      content: '删除失败',
    });
  }
  init();
};

const recoverBarrage = async (item: ComedyBarrageInfo) => {
  const recover = await recoverComedyBarrageApi(item.id);
  if (recover) {
    message.success('恢复成功');
  } else {
    message.warning({
      content: '恢复失败',
    });
  }
  query();
};
</script>

<template>
  <div class="p-2">
    <Page auto-content-height>
      <Grid>
        <template #toolbar-tools>
          <Button
            type="primary"
            @click="openModal()"
            v-access:code="['comedy:barrage:batch:save']"
          >
            批量新增
          </Button>
        </template>
        <template #colAnime="{ row }">
          <div class="flex flex-col justify-around py-1 pl-2 text-left">
            <span class="text-base font-normal">
              {{ row.anime_name || '—' }}
              <span v-if="row.series_alias" class="text-gray-500">
                {{ row.series_alias }}
              </span>
            </span>
          </div>
        </template>
        <template #colUser="{ row }">
          <div class="flex items-center justify-center gap-3 py-2">
            <Avatar
              v-if="
                row.user_avatar || row.user?.avatar || row.user?.info?.avatar
              "
              :src="
                row.user_avatar || row.user?.avatar || row.user?.info?.avatar
              "
              :size="48"
              style="border-radius: 8px"
            />
            <div class="flex flex-col text-left text-sm">
              <span>
                {{
                  row.user_name ||
                  row.user?.nickname ||
                  row.user?.original_nickname ||
                  row.user?.info?.nickname ||
                  '—'
                }}
              </span>
              <span class="mt-1 text-xs text-gray-500">
                {{ row.user_id }}
              </span>
            </div>
          </div>
        </template>
        <template #action="{ row }">
          <Button
            key="list-comedy-barrage-recover"
            class="anticon"
            type="link"
            @click="recoverBarrage(row)"
            v-if="row.original_content"
          >
            内容恢复
          </Button>
          <Popconfirm
            cancel-text="否"
            ok-text="是"
            title="确认删除吗？"
            @cancel="() => {}"
            @confirm="deleteBarrage(row)"
          >
            <Button
              key="list-comedy-barrage-delete"
              class="anticon"
              type="link"
              danger
              v-access:code="['comedy:barrage:delete']"
            >
              删除
            </Button>
          </Popconfirm>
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
