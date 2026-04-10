<script lang="ts" setup>
import { ref } from 'vue';

import { useVbenModal } from '@vben/common-ui';

import { Card, message } from 'ant-design-vue';

import { useVbenForm } from '#/adapter/form';
import DiskInputFields from '#/views/common/tag/modules/diskInputFields.vue';

// 网盘配置映射
const DISK_CONFIG = [
  { codeKey: 'baidu_code', key: 1, name: '百度网盘', urlKey: 'baidu_url' },
  // { codeKey: 'quark_code', key: 2, name: '夸克网盘', urlKey: 'quark_url' },
  // { codeKey: 'xunlei_code', key: 3, name: '迅雷网盘', urlKey: 'xunlei_url' },
  // { codeKey: 'mobile_code', key: 4, name: '移动网盘', urlKey: 'mobile_url' },
  // { codeKey: 'wukong_code', key: 5, name: '悟空网盘', urlKey: 'wukong_url' },
] as const;

type PromotionDiskDetail = {
  content?: string;
  items?: Array<{
    code?: string;
    key: number;
    url?: string;
    value?: string;
  }>;
  url?: unknown;
};

type PromotionDiskSubmitBody = {
  content: string;
  items: Array<{ code: string; key: number; url: string }>;
};

type ModalOpenData = {
  entityId: number;
  getDetail: (id: number) => Promise<PromotionDiskDetail>;
  reload?: () => void;
  update: (body: PromotionDiskSubmitBody, id: number) => Promise<unknown>;
};

type DiskFields = {
  baidu_code?: string;
  baidu_url?: string;
  content?: string;
  mobile_code?: string;
  mobile_url?: string;
  quark_code?: string;
  quark_url?: string;
  wukong_code?: string;
  wukong_url?: string;
  xunlei_code?: string;
  xunlei_url?: string;
};

const ctx = ref<ModalOpenData | null>(null);
const data = ref<DiskFields>({});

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
    ctx.value?.reload?.();
    modalApi.close();
  },
  onConfirm: async () => {
    if (!ctx.value) return;
    const isValid = await validate();
    if (!isValid.valid) return;

    const formData = await getValues();
    const content = (formData.content as string) || data.value.content || '';

    const items = DISK_CONFIG.map((config) => {
      const url = (data.value[config.urlKey] as string)?.trim() || '';
      const code = (data.value[config.codeKey] as string)?.trim() || '';
      return { code, key: config.key, url };
    }).filter((item) => item.url && item.code);

    if (items.length === 0) {
      message.error('请至少填写一个网盘的地址和提取码');
      return;
    }

    const invalidItems = items.filter((item) => !item.url || !item.code);
    if (invalidItems.length > 0) {
      message.error('所有填写的网盘地址和提取码都必须完整');
      return;
    }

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

    const submitData: PromotionDiskSubmitBody = {
      content,
      items,
    };

    try {
      await ctx.value.update(submitData, ctx.value.entityId);
      message.success('操作成功');
      modalApi.close();
    } catch (error) {
      console.error(error);
    } finally {
      ctx.value.reload?.();
    }
  },
  onOpenChange: async (isOpen: boolean) => {
    if (!isOpen) {
      ctx.value = null;
      data.value = {};
      return;
    }

    const init = modalApi.getData<ModalOpenData>();
    if (
      !init?.entityId ||
      typeof init.getDetail !== 'function' ||
      typeof init.update !== 'function'
    ) {
      message.error('弹窗参数不完整');
      return;
    }

    ctx.value = init;
    data.value = {};

    try {
      const res = await init.getDetail(init.entityId);

      if (res.content) {
        setValues({ content: res.content });
      }

      const items = res.items || res.url || [];
      if (Array.isArray(items) && items.length > 0) {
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
            const url = item.url || item.value || '';
            const code = item.code || '';
            if (url) {
              (data.value as Record<string, string>)[config.urlKey] = url;
              (data.value as Record<string, string>)[config.codeKey] = code;
            }
          }
        });
      }
    } catch (error) {
      console.error(error);
      message.error('获取详情失败');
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
