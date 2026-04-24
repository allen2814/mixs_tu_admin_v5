<script lang="ts" setup>
import type { TrainingCourseTeacherInfo } from '../typings';

import type { VxeGridProps } from '#/adapter/vxe-table';

import { computed, ref } from 'vue';

import { useVbenDrawer } from '@vben/common-ui';

import { Button, message, Popconfirm, Select } from 'ant-design-vue';

import { useVbenVxeGrid } from '#/adapter/vxe-table';
import {
  createTrainingCourseTeacherApi,
  deleteTrainingCourseTeacherApi,
  getTrainingCourseTeacherListApi,
  updateTrainingCourseTeacherApi,
} from '#/api';

const data = ref<Record<string, any>>();

const columnsComputed = computed(() => {
  return [
    {
      editRender: { autofocus: '.ant-select-selection-search-input' },
      field: 'contact_type',
      slots: { default: 'contact_type_label', edit: 'contact_type_select' },
      title: '类型',
    },
    {
      editRender: {
        attrs: ({ row }: any) => ({
          disabled: row.contact_type === 1 || row.contact_type === 2,
          placeholder: '请输入微信号',
        }),
        immediate: true,
        name: 'input',
      },
      field: 'wechat_number',
      title: '微信号',
    },
    {
      editRender: {
        attrs: ({ row }: any) => ({
          disabled: row.contact_type === 0 || row.contact_type === 2,
          placeholder: '请输入微信链接',
        }),
        immediate: true,
        name: 'input',
      },
      field: 'wechat_link',
      title: '微信链接',
    },
    {
      editRender: {
        attrs: ({ row }: any) => ({
          disabled: row.contact_type !== 2,
          placeholder: '请输入用户ID',
        }),
        immediate: true,
        name: 'input',
      },
      field: 'user_id',
      title: '站内客服',
    },
    {
      field: 'action',
      fixed: 'right',
      slots: { default: 'action' },
      title: '操作',
    },
  ];
});

const gridOptions: VxeGridProps<TrainingCourseTeacherInfo> = {
  columns: columnsComputed.value as any,
  editConfig: {
    autoClear: false,
    enabled: true,
    mode: 'row',
    showStatus: true,
    trigger: 'manual',
  },
  editRules: {
    contact_type: [{ message: '请选择联系方式类型', required: true }],
    user_id: [
      {
        message: '请输入用户ID',
        validator: ({ cellValue, row }: any) => {
          if (row.contact_type === 2 && !String(cellValue ?? '').trim()) {
            return new Error('请输入用户ID');
          }
        },
      },
    ],
    wechat_link: [
      {
        message: '请输入微信链接',
        validator: ({ cellValue, row }: any) => {
          if (row.contact_type === 1 && !cellValue) {
            return new Error('请输入微信链接');
          }
        },
      },
    ],
    wechat_number: [
      {
        message: '请输入微信号',
        validator: ({ cellValue, row }: any) => {
          if (row.contact_type === 0 && !cellValue) {
            return new Error('请输入微信号');
          }
        },
      },
    ],
  },
  proxyConfig: {
    ajax: {
      query: async () => {
        const res = await getTrainingCourseTeacherListApi({
          course_id: data.value?.row?.id,
        });
        // 如果返回的是数组，需要转换为分页格式
        if (Array.isArray(res)) {
          return {
            page: { total: res.length },
            items: res,
          };
        }
        return res;
      },
    },
  },
  showHeader: true,
};

const [Grid, gridApi] = useVbenVxeGrid({ gridOptions });

function shouldRemoveDraftTeacherRow(item: TrainingCourseTeacherInfo) {
  if (item.contact_type === 0) {
    return !String(item.wechat_number ?? '').trim();
  }
  if (item.contact_type === 1) {
    return !String(item.wechat_link ?? '').trim();
  }
  if (item.contact_type === 2) {
    return !String(item.user_id ?? '').trim();
  }
  return true;
}

const addEvent = async () => {
  const record = {
    contact_type: 0,
    user_id: '',
    wechat_link: '',
    wechat_number: '',
  };
  const { row: insertedRow } = (await gridApi.grid?.insertAt(record)) || {};
  if (insertedRow) {
    await gridApi.grid?.setEditRow(insertedRow);
  }
};

function hasEditStatus(row: TrainingCourseTeacherInfo) {
  return gridApi.grid?.isEditByRow(row);
}

async function editRowEvent(row: TrainingCourseTeacherInfo) {
  const recordset = gridApi.grid?.getRecordset();
  recordset?.insertRecords?.forEach((item) => {
    if (shouldRemoveDraftTeacherRow(item)) {
      gridApi.grid?.remove(item);
    }
  });
  await gridApi.grid?.setEditRow(row);
}

async function saveRowEvent(row: TrainingCourseTeacherInfo) {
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
      contact_type: row.contact_type,
      course_id: data.value?.row?.id,
      user_id: row.contact_type === 2 ? String(row.user_id ?? '').trim() : '',
      wechat_link: row.wechat_link || '',
      wechat_number: row.wechat_number || '',
    };
    gridApi.setLoading(true);
    row.id
      ? await updateTrainingCourseTeacherApi(formData, row.id)
      : await createTrainingCourseTeacherApi(formData);
    await gridApi.grid?.clearEdit();
    message.success('操作成功');
    gridApi.query();
  } catch {
    message.error('保存失败');
  } finally {
    gridApi.setLoading(false);
  }
}

const cancelRowEvent = (row: TrainingCourseTeacherInfo) => {
  const recordset = gridApi.grid?.getRecordset();
  recordset?.insertRecords?.forEach((item) => {
    if (shouldRemoveDraftTeacherRow(item)) {
      gridApi.grid?.remove(item);
    }
  });
  const hasSavedData =
    (row.contact_type === 0 && String(row.wechat_number ?? '').trim()) ||
    (row.contact_type === 1 && String(row.wechat_link ?? '').trim()) ||
    (row.contact_type === 2 && String(row.user_id ?? '').trim());
  if (hasSavedData) {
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
  },
});

const deleteTeacher = async (row: TrainingCourseTeacherInfo) => {
  const res = await deleteTrainingCourseTeacherApi({ ids: row.id! });
  if (res) {
    message.success('删除成功');
  } else {
    message.warning({
      content: '删除失败',
    });
  }
  gridApi.query();
};
</script>

<template>
  <Drawer title="老师配置" class="w-[50%]" destroy-on-close>
    <template #extra>
      <Button
        style="margin-right: 40px; margin-left: 20px"
        type="primary"
        @click="addEvent"
      >
        添加
      </Button>
    </template>
    <Grid>
      <template #contact_type_select="{ row }">
        <Select
          v-model:value="row.contact_type"
          placeholder="请选择联系方式类型"
          class="w-full"
          :options="[
            { label: '微信号', value: 0 },
            { label: '微信链接', value: 1 },
            { label: '站内客服', value: 2 },
          ]"
          @change="
            () => {
              if (row.contact_type === 0) {
                row.wechat_link = '';
                row.user_id = '';
              }
              if (row.contact_type === 1) {
                row.wechat_number = '';
                row.user_id = '';
              }
              if (row.contact_type === 2) {
                row.wechat_link = '';
                row.wechat_number = '';
              }
              gridApi.grid?.setEditRow(row);
              gridApi.grid?.validate(row);
            }
          "
        />
      </template>
      <template #contact_type_label="{ row }">
        <span>{{
          row.contact_type === 0
            ? '微信号'
            : row.contact_type === 1
              ? '微信链接'
              : '站内客服'
        }}</span>
      </template>
      <template #action="{ row }">
        <template v-if="hasEditStatus(row)">
          <Button
            type="link"
            @click="saveRowEvent(row)"
            key="list-course-teacher-save"
          >
            保存
          </Button>
          <Button
            type="link"
            @click="cancelRowEvent(row)"
            key="list-course-teacher-cancel"
          >
            取消
          </Button>
        </template>
        <template v-else>
          <Button
            key="list-course-teacher-update"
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
            @confirm="deleteTeacher(row)"
          >
            <Button
              class="anticon"
              type="link"
              danger
              key="list-course-teacher-delete"
            >
              删除
            </Button>
          </Popconfirm>
        </template>
      </template>
    </Grid>
  </Drawer>
</template>

<style scoped lang="less">
.anticon {
  font-weight: 550;
  font-size: 15px;
}
</style>
