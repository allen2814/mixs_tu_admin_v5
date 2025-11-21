<script lang="ts" setup>
import { ref } from 'vue';

import { useVbenModal } from '@vben/common-ui';

import { Card, message } from 'ant-design-vue';

import { useVbenForm } from '#/adapter/form';
import { getAlbumBaiduDetailApi, updateAlbumBaiduApi } from '#/api';
import DiskInputFields from '#/views/common/tag/modules/diskInputFields.vue';

// 网盘配置映射
const DISK_CONFIG = [
  { codeKey: 'baidu_code', key: 1, name: '百度网盘', urlKey: 'baidu_url' },
  // { codeKey: 'quark_code', key: 2, name: '夸克网盘', urlKey: 'quark_url' },
  // { codeKey: 'xunlei_code', key: 3, name: '迅雷网盘', urlKey: 'xunlei_url' },
  // { codeKey: 'mobile_code', key: 4, name: '移动网盘', urlKey: 'mobile_url' },
  // { codeKey: 'wukong_code', key: 5, name: '悟空网盘', urlKey: 'wukong_url' },
] as const;

type DiskData = {
  album_id?: number;
  baidu_code?: string;
  baidu_url?: string;
  content?: string;
  mobile_code?: string;
  mobile_url?: string;
  quark_code?: string;
  quark_url?: string;
  reload?: () => void;
  wukong_code?: string;
  wukong_url?: string;
  xunlei_code?: string;
  xunlei_url?: string;
};

const data = ref<DiskData>({});

// 检查 URL 是否包含 query 参数
function hasQueryParams(url: string): boolean {
  if (!url) return false;
  return url.includes('?');
}

// 移除 URL 中的 query 参数（? 及其后面的内容）
function removeQueryParams(url: string): string {
  if (!url) return url;
  const index = url.indexOf('?');
  if (index !== -1) {
    return url.slice(0, index);
  }
  return url;
}

// URL 合法性验证函数
function isValidUrl(url: string): boolean {
  if (!url || !url.trim()) return false;
  try {
    const urlObj = new URL(url);
    return ['http:', 'https:'].includes(urlObj.protocol);
  } catch {
    return false;
  }
}

const [BaseForm, { getValues, setValues, validate }] = useVbenForm({
  commonConfig: {
    componentProps: {
      class: 'w-4/5',
    },
  },
  layout: 'vertical',
  schema: [
    {
      component: 'Textarea',
      componentProps: {
        allowClear: true,
        autoSize: { maxRows: 5, minRows: 3 },
        placeholder: '请输入要求文案',
        showCount: true,
      },
      fieldName: 'content',
      label: '要求文案',
    },
  ],
  showDefaultActions: false,
  wrapperClass: 'grid-cols-1',
});

const [Modal, modalApi] = useVbenModal({
  draggable: true,
  onCancel() {
    data.value.reload?.();
    modalApi.close();
  },
  onConfirm: async () => {
    const isValid = await validate();
    if (!isValid.valid) return;

    const formData = await getValues();
    const content = (formData.content as string) || data.value.content || '';

    // 使用 map 和 filter 构建 items 数组
    const items = DISK_CONFIG.map((config) => {
      let url = (data.value[config.urlKey] as string)?.trim() || '';
      // 检查并移除 query 参数
      if (hasQueryParams(url)) {
        const configName = config.name;
        message.warning(
          `${configName}地址不能包含查询参数（?及后面的内容），已自动移除`,
        );
        url = removeQueryParams(url);
      }
      const code = (data.value[config.codeKey] as string)?.trim() || '';
      return { code, key: config.key, url };
    }).filter((item) => item.url && item.code); // 只保留 url 和 code 都有的项

    // 验证：至少有一项
    if (items.length === 0) {
      message.error('请至少填写一个网盘的地址和提取码');
      return;
    }

    // 验证：每项的 url 和 code 都必须填
    const invalidItems = items.filter((item) => !item.url || !item.code);
    if (invalidItems.length > 0) {
      message.error('所有填写的网盘地址和提取码都必须完整');
      return;
    }

    // 验证：URL 地址合法性
    const invalidUrlItems = items.filter((item) => !isValidUrl(item.url));
    if (invalidUrlItems.length > 0) {
      const invalidNames = invalidUrlItems
        .map((item) => {
          const config = DISK_CONFIG.find((c) => c.key === item.key);
          return config?.name;
        })
        .filter(Boolean)
        .join('、');
      message.error(`${invalidNames}的地址格式不正确，请输入有效的 URL 地址`);
      return;
    }

    const submitData = {
      content,
      items,
    };

    try {
      await updateAlbumBaiduApi(submitData, data.value.album_id!);
      message.success('操作成功');
      modalApi.close();
    } catch (error) {
      console.error(error);
    } finally {
      data.value.reload?.();
    }
  },
  onOpenChange: async (isOpen: boolean) => {
    if (isOpen) {
      const init = modalApi.getData<Record<string, any>>();
      data.value = {
        album_id: init.album_id,
        reload: init.reload,
      };
      try {
        const res = await getAlbumBaiduDetailApi(init.album_id);

        // 设置要求文案
        if (res.content) {
          setValues({ content: res.content });
        }

        // 如果后端返回的是 items 数组格式，需要转换为各个网盘类型的字段
        const items = res.items || res.url || [];
        if (Array.isArray(items) && items.length > 0) {
          // 使用 map 和 find 优化数据回显
          DISK_CONFIG.forEach((config) => {
            const item = items.find(
              (it: {
                code?: string;
                key: number;
                url?: string;
                value?: string;
              }) => it.key === config.key,
            );
            if (item) {
              let url = item.url || item.value || '';
              // 从后端获取数据时也移除 query 参数
              url = removeQueryParams(url);
              const code = item.code || '';
              if (url) {
                (data.value as any)[config.urlKey] = url;
                (data.value as any)[config.codeKey] = code;
              }
            }
          });
        }
      } catch (error) {
        console.error(error);
        message.error('获取详情失败');
      }
    }
  },
});
</script>
<template>
  <Modal destroy-on-close title="推广网盘编辑" class="w-[50%]">
    <BaseForm class="mt-2" />
    <div class="mt-4 space-y-3">
      <Card
        v-for="config in DISK_CONFIG"
        :key="config.key"
        :class="
          [
            '!border-blue-200',
            '!border-purple-200',
            '!border-orange-200',
            '!border-green-200',
            '!border-red-200',
          ][config.key - 1]
        "
        size="small"
        :title="config.name"
      >
        <DiskInputFields
          v-model:code="(data as any)[config.codeKey]"
          v-model:url="(data as any)[config.urlKey]"
          :label="config.name"
        />
      </Card>
    </div>
  </Modal>
</template>
