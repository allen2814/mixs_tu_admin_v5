<script lang="ts" setup>
import type { VxeGridProps } from '#/adapter/vxe-table';

import { computed, nextTick, ref, watch } from 'vue';

import { useVbenDrawer } from '@vben/common-ui';

import { Button, Image, InputNumber, Modal, Popconfirm } from 'ant-design-vue';

import { useVbenVxeGrid } from '#/adapter/vxe-table';
import { getCoverColorApi } from '#/api';
import { formatRgbString } from '#/views/common/colorpicker/utils';
import UploadImage from '#/views/common/upload/uploadImage.vue';

interface CoverItem {
  cover: string;
  cover_color: string;
  duration: number;
  index: number;
}

interface CoverItemInput {
  cover: string;
  cover_color: string;
  duration?: number;
}

const tableData = ref<CoverItem[]>([]);
const uploadFileList = ref<any>([]);
const selectedRow = ref<CoverItem | null>(null);

// 行点击事件，选中行
const handleRowClick = (params: { row: CoverItem }) => {
  // 从 tableData 中找到对应的行，确保引用一致
  const rowIndex = tableData.value.findIndex(
    (item) =>
      item.index === params.row.index && item.cover === params.row.cover,
  );
  if (rowIndex !== -1 && tableData.value[rowIndex]) {
    selectedRow.value = tableData.value[rowIndex];
    // 更新上传组件的文件列表
    if (selectedRow.value) {
      uploadFileList.value = selectedRow.value.cover
        ? [{ url: selectedRow.value.cover }]
        : [];
      // 设置当前行高亮
      nextTick(() => {
        if (gridApi.grid && selectedRow.value) {
          gridApi.grid.setCurrentRow(selectedRow.value);
        }
      });
    }
  }
};

// 判断行是否被选中
const isRowSelected = (row: CoverItem) => {
  return (
    selectedRow.value &&
    selectedRow.value.index === row.index &&
    selectedRow.value.cover === row.cover
  );
};

const gridOptions: VxeGridProps<CoverItem> = {
  columns: [
    {
      field: 'cover',
      slots: { default: 'cover' },
      title: '封面',
      width: 150,
    },
    {
      field: 'cover_color',
      slots: { default: 'cover_color' },
      title: '颜色值',
    },
    {
      field: 'duration',
      title: '出现时间（秒）',
      width: 140,
    },
    { field: 'index', title: '索引' },
    {
      field: 'action',
      fixed: 'right',
      slots: { default: 'action' },
      title: '操作',
    },
  ],
  data: [],
  rowClassName: ({ row }: { row: CoverItem }) => {
    return isRowSelected(row) ? 'selected-row' : '';
  },
  rowConfig: {
    isHover: true,
  },
};

const gridEvents = {
  cellClick: handleRowClick,
};

const [Grid, gridApi] = useVbenVxeGrid({ gridEvents, gridOptions });

// 从值初始化数据
const initDataFromValue = (value?: CoverItemInput[]) => {
  const newData =
    value && value.length > 0
      ? value.map((item, index) => {
          // 如果 cover_color 不带 rgb() 包装，则添加
          let coverColor = item.cover_color || '';
          if (coverColor && !coverColor.includes('rgb(')) {
            coverColor = formatRgbString(coverColor);
          }
          return {
            ...item,
            cover_color: coverColor,
            duration: item.duration ?? 0,
            index: index + 1,
          };
        })
      : [];
  tableData.value = newData;
  // 更新表格数据
  updateGridData();
};

// 更新表格数据
const updateGridData = () => {
  gridApi.setState({
    gridOptions: {
      data: tableData.value,
    },
  });
};

// 监听 tableData 变化，更新表格
watch(
  () => tableData.value,
  () => {
    updateGridData();
  },
  { deep: true },
);

// 计算标题
const drawerTitle = computed(() => {
  const count = tableData.value.length;
  return count > 0 ? `编辑封面（${count}）` : '添加封面';
});

// 从 drawerApi 获取的数据
const drawerData = ref<{
  defaultValue?: CoverItemInput[];
  onConfirm?: (data: CoverItemInput[]) => void;
}>({});

const [Drawer, drawerApi] = useVbenDrawer({
  onConfirm: () => {
    const onConfirmHandler = drawerData.value.onConfirm;
    if (onConfirmHandler) {
      const data = tableData.value.map(({ index: _index, ...rest }) => {
        // 处理颜色值，去掉 rgb() 包装，只保留数字
        const coverColor = rest.cover_color || '';
        const colorNumbers = coverColor
          .replaceAll('rgb(', '')
          .replaceAll(')', '');
        return {
          ...rest,
          cover_color: colorNumbers,
        };
      });
      onConfirmHandler(data);
    }
    drawerApi.close();
  },
  onOpenChange(isOpen: boolean) {
    if (isOpen) {
      // 从 drawerApi.getData() 获取数据
      const data = drawerApi.getData<{
        defaultValue?: CoverItemInput[];
        onConfirm?: (data: CoverItemInput[]) => void;
      }>();
      if (data) {
        drawerData.value = data;
        // 使用 drawerApi 中的数据初始化
        if (data.defaultValue && data.defaultValue.length > 0) {
          initDataFromValue(data.defaultValue);
        } else {
          initDataFromValue([]);
        }
      } else {
        // 如果没有从 drawerApi 获取到数据，初始化为空数组
        initDataFromValue([]);
      }
    }
  },
});

// 上传成功回调
const handleUploadChange = async (res: string) => {
  // 如果 res 为空字符串，说明是删除操作，不添加新数据
  if (!res) {
    // 如果当前有选中的行，清空其封面
    if (selectedRow.value) {
      const rowIndex = tableData.value.findIndex(
        (item) =>
          item.index === selectedRow.value!.index &&
          item.cover === selectedRow.value!.cover,
      );
      if (rowIndex !== -1 && tableData.value[rowIndex]) {
        tableData.value[rowIndex].cover = '';
        tableData.value[rowIndex].cover_color = '';
        selectedRow.value = tableData.value[rowIndex];
      }
    }
    return;
  }

  // 只有添加时才新增数据
  try {
    const color = await getCoverColorApi(res);
    const rgbColor = formatRgbString(color.rgb);

    // 添加新数据
    const newItem: CoverItem = {
      cover: res,
      cover_color: rgbColor,
      duration: 0,
      index: tableData.value.length + 1,
    };
    tableData.value = [...tableData.value, newItem];
    // 选中新添加的行
    selectedRow.value = newItem;
    // 更新上传组件的文件列表
    uploadFileList.value = [{ url: res }];
    // 设置当前行高亮
    nextTick(() => {
      if (gridApi.grid && selectedRow.value) {
        gridApi.grid.setCurrentRow(selectedRow.value);
      }
    });
  } catch {
    Modal.error({
      content: '获取封面颜色失败',
      title: '错误',
    });
  }
};

// 删除行
const handleDelete = (row: CoverItem) => {
  // 使用索引来查找和删除，因为对象引用可能不同
  const index = tableData.value.findIndex(
    (item) => item.index === row.index && item.cover === row.cover,
  );
  if (index !== -1) {
    const newData = [...tableData.value];
    newData.splice(index, 1);
    // 重新计算索引
    newData.forEach((item, idx) => {
      item.index = idx + 1;
    });
    tableData.value = newData;
    // 如果删除的是选中的行，清空选中
    if (selectedRow.value && selectedRow.value.index === row.index) {
      selectedRow.value = null;
      uploadFileList.value = [];
    }
  }
};

// 颜色值编辑
const handleColorChange = (newColor: string) => {
  if (selectedRow.value) {
    // 找到 tableData 中对应的项并更新
    const currentSelected = selectedRow.value;
    const rowIndex = tableData.value.findIndex(
      (item) =>
        item.index === currentSelected.index &&
        item.cover === currentSelected.cover,
    );
    if (rowIndex !== -1 && tableData.value[rowIndex]) {
      tableData.value[rowIndex].cover_color = newColor;
      // 更新 selectedRow 引用
      selectedRow.value = tableData.value[rowIndex];
    }
  }
};

// 时长编辑
const handleDurationChange = (value: number) => {
  const numValue = typeof value === 'number' ? value : 0;
  if (selectedRow.value) {
    // 找到 tableData 中对应的项并更新
    const currentSelected = selectedRow.value;
    const rowIndex = tableData.value.findIndex(
      (item) =>
        item.index === currentSelected.index &&
        item.cover === currentSelected.cover,
    );
    if (rowIndex !== -1 && tableData.value[rowIndex]) {
      tableData.value[rowIndex].duration = numValue;
      // 更新 selectedRow 引用
      selectedRow.value = tableData.value[rowIndex];
    }
  }
};

const open = () => {
  // 数据初始化在 onOpenChange 中处理
  drawerApi.open();
};

defineExpose({
  open,
});
</script>

<template>
  <Drawer destroy-on-close :title="drawerTitle" class="w-1/2">
    <div class="p-4">
      <div class="mb-4 space-y-4">
        <div>
          <UploadImage
            aspect-ratio="1/1"
            :file-list="uploadFileList as any"
            path="manage/album/cover"
            :size="5"
            title="标准图，正方形，尺寸为：1：1"
            @change="handleUploadChange"
          />
        </div>
        <div v-if="selectedRow" class="space-y-2">
          <div class="text-sm font-medium">当前选中项：</div>
          <div class="flex items-center gap-4">
            <div v-if="selectedRow.cover">
              <Image :preview="false" :src="selectedRow.cover" :width="100" />
            </div>
            <div class="flex-1 space-y-4">
              <div>
                <div class="mb-2 text-sm">颜色值：</div>
                <color-picker
                  v-model:pure-color="selectedRow.cover_color"
                  picker-type="chrome"
                  format="rgb"
                  :debounce="200"
                  @update:pure-color="handleColorChange"
                />
              </div>
              <div>
                <div class="mb-2 text-sm">时长（秒）：</div>
                <InputNumber
                  v-model:value="selectedRow.duration"
                  :min="0"
                  :precision="0"
                  @change="handleDurationChange"
                />
              </div>
            </div>
          </div>
        </div>
        <div v-else class="text-sm text-gray-500">
          请点击表格中的行来选择要编辑的项
        </div>
      </div>
      <Grid>
        <template #cover="{ row }">
          <Image :preview="false" :src="row.cover" :width="100" />
        </template>
        <template #cover_color="{ row }">
          <div class="flex items-center gap-2">
            <div
              class="h-6 w-6 rounded border"
              :style="{ backgroundColor: row.cover_color }"
            ></div>
            <span>{{ row.cover_color }}</span>
          </div>
        </template>
        <template #action="{ row }">
          <Popconfirm
            cancel-text="取消"
            ok-text="确认"
            title="确认删除这条数据吗？"
            @confirm="handleDelete(row)"
          >
            <Button danger type="link">删除</Button>
          </Popconfirm>
        </template>
      </Grid>
    </div>
  </Drawer>
</template>

<style scoped>
:deep(.selected-row) {
  background-color: hsl(var(--accent)) !important;
}

:deep(.selected-row:hover) {
  background-color: hsl(var(--accent-hover)) !important;
}
</style>
