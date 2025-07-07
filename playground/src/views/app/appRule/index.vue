<script setup lang="ts">
import type { VbenFormProps } from '@vben/common-ui';

import type { AppRuleInfo } from './typings';

import type { VxeGridProps } from '#/adapter/vxe-table';

import { ref } from 'vue';

import { useVbenModal } from '@vben/common-ui';

import { Button, Card, message, Popconfirm, Tag } from 'ant-design-vue';

import { useVbenVxeGrid } from '#/adapter/vxe-table';
import { deleteAppRuleApi, getAppRuleListApi } from '#/api';
import EditableSort from '#/views/components/editableSort.vue';

import ExtraModal from './component/modal.vue';
import { filterSchema } from './formData';
import { columns } from './tableData';

const activeKey = ref<string>('1');

const formOptions: VbenFormProps = {
  collapsed: false,
  schema: filterSchema,
  showCollapseButton: true,
  submitOnEnter: true,
};

function handleTabChange(e: string) {
  activeKey.value = e;
}
const tabList = [
  {
    key: '1',
    tab: 'Android',
  },
  {
    key: '2',
    tab: 'IOS',
  },
];

const gridOptions: VxeGridProps<AppRuleInfo> = {
  columns,
  proxyConfig: {
    ajax: {
      query: async ({ page }, formValues) => {
        return await getAppRuleListApi({
          category_id: Number(activeKey.value),
          orderBy: 'sort_order',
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

const openModal = (isUpdate?: boolean, row?: AppRuleInfo) => {
  modalApi.setData({
    isUpdate,
    reload: query,
    row,
  });
  modalApi.open();
};

const deleteRule = async (item: AppRuleInfo) => {
  const dele = await deleteAppRuleApi({ ids: item?.id });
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
      :tab-list="tabList"
      :active-tab-key="activeKey"
      @tab-change="handleTabChange"
    >
      <template #extra>
        <Button
          type="primary"
          @click="openModal()"
          v-access:code="['recharge:rule:create']"
        >
          创建规则
        </Button>
      </template>
      <Grid :key="activeKey">
        <template #edit_num="{ row }">
          <EditableSort
            :access-code="['recharge:rule:update']"
            :id="row.id"
            path="/order/recharge/rule/update"
            field="sort_order"
            :query="query"
            :row="row"
          />
        </template>
        <template #type_id="{ row }">
          <div>
            <div v-if="row.type_id === 1">
              <div>
                <span class="text-gray-400">类型: </span>
                <span><Tag color="#bc64a4">充值</Tag></span>
              </div>
              <div>
                <span class="text-gray-400">赠币: </span>
                <span class="whitespace-pre-wrap">{{ row.egold }}</span>
              </div>
              <div>
                <span class="text-gray-400">赠券: </span>
                <span class="whitespace-pre-wrap">{{ row.coupon }} </span>
              </div>
            </div>
            <div v-else>
              <div>
                <span class="text-gray-400">类型: </span>
                <span>
                  <Tag color="#e6b422" v-if="row.type_id === 2">包月</Tag>
                  <Tag color="#c3d825" v-else-if="row.type_id === 3">
                    连续包月
                  </Tag>
                  <Tag color="#ec6800" v-else-if="row.type_id === 4">包年</Tag>
                  <span v-else-if="row.type_id === 5">
                    <Tag color="#ec6800" v-if="row.day_type === 1">天</Tag>
                    <Tag color="#ec6800" v-else-if="row.day_type === 2">
                      小时
                    </Tag>
                    <Tag color="#ec6800" v-else-if="row.day_type === 3">
                      分钟
                    </Tag>
                  </span>
                </span>
              </div>
              <div>
                <span class="text-gray-400">时长: </span>
                <span class="whitespace-pre-wrap" v-if="row.type_id === 5">
                  {{ row.day_time }}
                  {{
                    row.day_type === 1
                      ? '天'
                      : row.day_type === 2
                        ? '小时'
                        : '分钟'
                  }}
                </span>
                <span class="whitespace-pre-wrap" v-else>
                  {{ row.month_time / 86400 }}天
                </span>
              </div>
            </div>
          </div>
        </template>
        <template #action="{ row }">
          <Button
            key="list-app-rule-update"
            class="anticon"
            type="link"
            @click="openModal(true, row)"
            v-access:code="['recharge:rule:update']"
          >
            编辑
          </Button>
          <Popconfirm
            cancel-text="否"
            ok-text="是"
            title="确认删除吗？"
            @cancel="() => {}"
            @confirm="deleteRule(row)"
          >
            <Button
              key="list-app-rule-delete"
              class="anticon"
              type="link"
              danger
              v-access:code="['recharge:rule:delete']"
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
