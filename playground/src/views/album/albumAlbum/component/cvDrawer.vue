<script lang="ts" setup>
import type { SelectOption } from '@vben/types';

import type { AlbumAlbumCvInfo, AlbumCvInfo } from '../../albumCv/typings';
import type { AlbumRoleInfo, AlbumSound } from '../typings';

import type { VxeGridProps } from '#/adapter/vxe-table';

import { computed, ref, watch } from 'vue';

import { useVbenDrawer, useVbenModal } from '@vben/common-ui';

import { Button, Card, message, Popconfirm, Select } from 'ant-design-vue';

import { useVbenVxeGrid } from '#/adapter/vxe-table';
import {
  createAlbumAlbumCvApi,
  deleteAlbumAlbumCvApi,
  exportAlbumCvApi,
  getAlbumAlbumCvListApi,
  getAlbumCvInfoListApi,
  getAlbumRoleInfoListApi,
  updateAlbumAlbumCvApi,
} from '#/api';

import CvBatchModal from './cvBatchModal.vue';

const tabList = [
  { key: '1', tab: '主役' },
  { key: '2', tab: '协役' },
  { key: '3', tab: '工作人员' },
];

const data = ref<Record<string, any>>();
const cv_list = ref<SelectOption[]>([]);
const role_list = ref<SelectOption[]>([]);
const activeKey = ref<string>('1');
const cvSearchValue = ref('');
const roleSearchValue = ref('');
const cvSearchLoading = ref(false);
const roleSearchLoading = ref(false);

const fetchCvList = async (searchKey?: string) => {
  try {
    cvSearchLoading.value = true;
    const cvList = await getAlbumCvInfoListApi({
      pageSize: 20,
      search_key: searchKey,
    });
    cv_list.value = cvList.items?.map((item: AlbumCvInfo) => ({
      label: item.nickname,
      value: item.cv_id,
    }));
  } finally {
    cvSearchLoading.value = false;
  }
};

const fetchRoleList = async (searchKey?: string) => {
  try {
    roleSearchLoading.value = true;
    const roleList = await getAlbumRoleInfoListApi({
      album_id: data.value?.row?.album_id,
      pageSize: 20,
      search_key: searchKey,
    });
    role_list.value = roleList.map((item: AlbumRoleInfo) => ({
      label: item.role?.name,
      value: item.role_id,
    }));
  } finally {
    roleSearchLoading.value = false;
  }
};

const handleCvSearch = async (value: string) => {
  cvSearchValue.value = value;
  await fetchCvList(value);
};

const handleRoleSearch = async (value: string) => {
  roleSearchValue.value = value;
  await fetchRoleList(value);
};

const columnsComputed = computed(() => {
  return [
    {
      editRender: { autofocus: '.ant-select-selection-search-input' },
      field: 'cv_id',
      slots: { default: 'cv_label', edit: 'cv_select' },
      title: 'CV',
    },
    {
      editRender: {
        attrs: { placeholder: '请输入参演角色' },
        immediate: true,
        name: 'input',
      },
      field: 'actor',
      title: '参演角色',
    },
    {
      editRender: { autofocus: '.ant-select-selection-search-input' },
      field: 'role_id',
      slots: { default: 'role_label', edit: 'role_select' },
      title: '投喂角色',
    },
    {
      editRender: {
        attrs: { placeholder: '请输入排序' },
        immediate: true,
        name: 'input',
        props: {
          type: 'number',
        },
      },
      field: 'sort_order',
      title: '排序',
    },
    {
      field: 'action',
      fixed: 'right',
      slots: { default: 'action' },
      title: '操作',
    },
  ];
});

const columns = ref(columnsComputed.value);

watch([cv_list, role_list], () => {
  columns.value = columnsComputed.value;
});

const gridOptions: VxeGridProps<AlbumSound> = {
  columns: columns.value as any,
  editConfig: {
    autoClear: false,
    enabled: true,
    mode: 'row',
    showStatus: true,
    trigger: 'manual',
  },
  editRules: {
    cv_id: [{ message: '请选择CV', required: true }],
    sort_order: [{ message: '请输入排序', required: true }],
  },
  proxyConfig: {
    ajax: {
      query: async ({ page }) => {
        const res = await getAlbumAlbumCvListApi({
          album_id: data.value?.row?.album_id,
          page: page.currentPage,
          pageSize: page.pageSize,
          type_id: Number(activeKey.value),
        });
        return res;
      },
    },
  },
  showHeader: true,
};

function handleTabChange(e: string) {
  activeKey.value = e;
}

const [Grid, gridApi] = useVbenVxeGrid({ gridOptions });

const addEvent = async () => {
  cvSearchValue.value = '';
  roleSearchValue.value = '';
  await Promise.all([fetchCvList(), fetchRoleList()]);
  const record = {
    actor: '',
    cv_id: null,
    role_id: undefined,
    sort_order: undefined,
  };
  const { row: insertedRow } = (await gridApi.grid?.insertAt(record)) || {};
  if (insertedRow) {
    await gridApi.grid?.setEditRow(insertedRow);
  }
};

function hasEditStatus(row: AlbumAlbumCvInfo) {
  return gridApi.grid?.isEditByRow(row);
}

async function editRowEvent(row: AlbumAlbumCvInfo) {
  if (row.role_id === 0) {
    row.role_id = undefined;
  }
  const recordset = gridApi.grid?.getRecordset();
  recordset?.insertRecords?.forEach((item) => {
    if (!item.cv_id || !item.sort_order) {
      gridApi.grid?.remove(item);
    }
  });
  await gridApi.grid?.setEditRow(row);
  if (row.cv_id) {
    await handleCvSearch(row.cv_name || '');
  }
  if (row.role_id) {
    await handleRoleSearch(row.role_name || '');
  }
  if (cv_list.value.length === 0 || role_list.value.length === 0) {
    await Promise.all([fetchCvList(), fetchRoleList()]);
  }
}

async function saveRowEvent(row: AlbumAlbumCvInfo) {
  try {
    const errMap = (await gridApi.grid?.validate(row)) as unknown;
    if (errMap) {
      const firstError = Object.values(errMap)[0]?.[0]?.rule?.$options?.message;
      if (firstError) {
        message.error(firstError);
      }
      return;
    }
    const formData = {
      ...row,
      album_id: data.value?.row?.album_id,
      type_id: Number(activeKey.value),
    };
    gridApi.setLoading(true);
    row.id
      ? await updateAlbumAlbumCvApi(formData, row.id)
      : await createAlbumAlbumCvApi(formData);
    await gridApi.grid?.clearEdit();
    message.success('操作成功');
    gridApi.query();
  } catch {
    message.error('保存失败');
  } finally {
    gridApi.setLoading(false);
  }
}

const cancelRowEvent = (row: AlbumAlbumCvInfo) => {
  const recordset = gridApi.grid?.getRecordset();
  recordset?.insertRecords?.forEach((item) => {
    if (!item.cv_id || !item.sort_order) {
      gridApi.grid?.remove(item);
    }
  });
  if (row.cv_id && row.sort_order) {
    gridApi.grid?.clearEdit();
  }
};

const [Drawer, drawerApi] = useVbenDrawer({
  onCancel() {
    data.value?.reload?.();
    drawerApi.close();
  },
  onConfirm() {
    data.value?.reload?.();
    drawerApi.close();
  },
  async onOpenChange(isOpen: boolean) {
    if (!isOpen) {
      data.value?.reload?.();
      return;
    }
    const init = drawerApi.getData<Record<string, any>>();
    data.value = init;
    await Promise.all([fetchCvList(), fetchRoleList()]);
  },
});

const deleteAlbumCv = async (row: AlbumAlbumCvInfo) => {
  const res = await deleteAlbumAlbumCvApi({ ids: row.id });
  if (res) {
    message.success('删除成功');
  } else {
    message.warning({
      content: '删除失败',
    });
  }
  gridApi.query();
};
const clearCv = async (row: AlbumAlbumCvInfo) => {
  row.cv_id = null;
  row.cv_name = '';
  await fetchCvList();
};

const clearRole = async (row: AlbumAlbumCvInfo) => {
  row.role_id = undefined;
  row.role_name = '';
  await fetchRoleList();
};

const [Modal, modalApi] = useVbenModal({
  connectedComponent: CvBatchModal,
});

const batchAddEvent = async () => {
  const { row } = data?.value || {};
  modalApi.setData({
    album_id: row?.album_id,
    album_name: `${row?.info?.name}${row?.info?.series_name}`,
    reload: () => {
      gridApi.query();
    },
  });
  modalApi.open();
};

const downloadTemplate = async () => {
  const url = `https://rabbit-u.oss-cn-hangzhou.aliyuncs.com/common/cv.xlsx`;
  window.open(url, '_self');
};

const exportCv = async () => {
  const res = await exportAlbumCvApi({ album_id: data.value?.row?.album_id });
  if (res) {
    message.success('导出成功');
  }
};
</script>

<template>
  <Drawer title="CV绑定" class="w-[50%]" destroy-on-close>
    <Card
      :tab-list="tabList"
      :active-tab-key="activeKey"
      @tab-change="handleTabChange"
    >
      <Grid :key="activeKey">
        <template #toolbar-tools>
          <Button type="link" @click="exportCv">导出CV</Button>
          <Button type="link" @click="downloadTemplate">下载上传模板</Button>
          <Button @click="batchAddEvent"> 批量添加 </Button>
          <Button style="margin-left: 20px" type="primary" @click="addEvent">
            添加
          </Button>
        </template>
        <template #cv_select="{ row }">
          <Select
            v-model:value="row.cv_id"
            placeholder="请选择CV"
            class="w-full"
            :options="cv_list"
            :loading="cvSearchLoading"
            show-search
            :filter-option="false"
            allow-clear
            @search="handleCvSearch"
            @change="() => gridApi.grid?.validate(row)"
            @clear="() => clearCv(row)"
          />
        </template>
        <template #cv_label="{ row }">
          <span>{{ row.cv_name }}</span>
        </template>
        <template #role_select="{ row }">
          <Select
            v-model:value="row.role_id"
            placeholder="请选择投喂角色"
            class="w-full"
            :options="role_list"
            :loading="roleSearchLoading"
            show-search
            :filter-option="false"
            allow-clear
            @search="handleRoleSearch"
            @change="() => gridApi.grid?.validate(row)"
            @clear="() => clearRole(row)"
          />
        </template>
        <template #role_label="{ row }">
          <span>{{ row.role_name }}</span>
        </template>
        <template #action="{ row }">
          <template v-if="hasEditStatus(row)">
            <Button
              type="link"
              @click="saveRowEvent(row)"
              key="list-album-cv-save"
            >
              保存
            </Button>
            <Button
              type="link"
              @click="cancelRowEvent(row)"
              key="list-album-cv-cancel"
            >
              取消
            </Button>
          </template>
          <template v-else>
            <Button
              key="list-album-cv-update"
              class="anticon"
              type="link"
              @click="editRowEvent(row)"
            >
              编辑
            </Button>
            <Popconfirm
              cancel-text="否"
              ok-text="是"
              title="确认删除吗？"
              @cancel="() => {}"
              @confirm="deleteAlbumCv(row)"
            >
              <Button
                class="anticon"
                type="link"
                danger
                key="list-album-cv-delete"
              >
                删除
              </Button>
            </Popconfirm>
          </template>
        </template>
      </Grid>
    </Card>
    <Modal />
  </Drawer>
</template>

<style scoped lang="less">
.anticon {
  font-weight: 550;
  font-size: 15px;
}
</style>
