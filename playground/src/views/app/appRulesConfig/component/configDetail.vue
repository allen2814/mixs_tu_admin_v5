<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';

import { Button, Card, Col, Input, message, Row, Steps } from 'ant-design-vue';

import { createAppRulesTemplateApi, getAppRulesListApi } from '#/api';
import checkedIcon from '#/assets/images/checked.png';
import Banner from '#/views/components/banner.vue';

defineProps<{
  isMemberConfig: boolean;
}>();

// 响应式状态
const currentStep = ref<number>(1);
const selectedConfigIds = ref<string[]>([]);
const configList = ref<any[]>([]);
const configName = ref<string>('');

const route = useRoute();
const router = useRouter();

// 从路由params获取参数
const activeKey = computed(() => route.params.activeKey as string);
const ruleModule = computed(() => {
  try {
    return route.params.ruleModule
      ? JSON.parse(route.params.ruleModule as string)
      : null;
  } catch {
    return null;
  }
});
const configNameParam = computed(
  () => (route.params.configName as string) || '',
);

// 工具函数
const formatMoney = (cents: any): string => {
  const amount = Number(cents) || 0;
  return (amount / 100).toFixed(2);
};

const formatDuration = (seconds: any): string => {
  const monthsInSeconds = 30 * 24 * 60 * 60;
  const months = Math.round(Number(seconds) / monthsInSeconds);
  return months > 0 ? `${months}个月` : '1个月';
};

// 配置常量
const CONFIG_MAPPINGS = {
  SUBMIT: {
    1: { egold: 1, golden_turnip: 2 },
    2: { album_vip: 3, novel_vip: 5, svip: 4 },
  },
  TYPES: {
    1: {
      configs: [
        { defaultValue: 600, idPrefix: 'egold', title: '胡萝卜', type: 1 },
        {
          defaultValue: 1000,
          idPrefix: 'golden_turnip',
          title: '金萝卜',
          type: 2,
        },
      ],
    },
    2: {
      configs: [
        {
          defaultValue: 2_592_000,
          idPrefix: 'album_vip',
          title: 'VIP 广播剧',
          type: 3,
        },
        { defaultValue: 2_592_000, idPrefix: 'svip', title: 'SVIP', type: 4 },
        {
          defaultValue: 2_592_000,
          idPrefix: 'novel_vip',
          title: 'VIP 小说',
          type: 5,
        },
      ],
    },
  },
} as const;

// 获取配置列表
const fetchConfigList = async () => {
  try {
    const { items = [] } = await getAppRulesListApi({});
    const currentRechargeType = activeKey.value === '1' ? 1 : 2;

    const filteredItems = items.filter(
      (item: any) => item.recharge_type === currentRechargeType,
    );

    const osGroups = new Map<number, any[]>();
    filteredItems.forEach((item: any) => {
      const osKey = item.os;
      if (!osGroups.has(osKey)) osGroups.set(osKey, []);
      osGroups.get(osKey)!.push(item);
    });

    const groupedConfigs = buildConfigStructure(osGroups, currentRechargeType);
    configList.value = groupedConfigs;

    // 处理回显数据
    handleDataEcho();
  } catch (error) {
    console.error('获取配置列表失败:', error);
    setDefaultConfig();
  }
};

// 构建配置结构
const buildConfigStructure = (
  osGroups: Map<number, any[]>,
  rechargeType: number,
) => {
  const groupedConfigs: any[] = [];
  const configs =
    CONFIG_MAPPINGS.TYPES[rechargeType as keyof typeof CONFIG_MAPPINGS.TYPES]
      .configs;

  osGroups.forEach((osItems, osKey) => {
    configs.forEach(({ defaultValue, idPrefix, title, type }) => {
      const filteredItems = osItems.filter(
        (item: any) => item.children_type === type,
      );
      if (filteredItems.length === 0) return;

      const isRecharge = rechargeType === 1;
      const osText = osKey === 1 ? '安卓' : 'IOS';

      groupedConfigs.push({
        id: `${idPrefix}_${osKey}`,
        os: osKey,
        recharge_type: rechargeType,
        step: osKey,
        title: `${osText}${isRecharge ? title : ` ${title}`}`,
        children: filteredItems.map((item: any) => ({
          type_num: isRecharge
            ? item.type_num || defaultValue
            : formatDuration(item.type_num || defaultValue),
          title,
          money: formatMoney(item.money),
          id: item.id,
        })),
        children_type: type,
      });
    });
  });

  return groupedConfigs;
};

// 处理回显数据
const handleDataEcho = () => {
  if (!ruleModule.value) return;

  configName.value = configNameParam.value;

  const selectedIds: string[] = [];
  Object.values(ruleModule.value).forEach((ids: any) => {
    if (Array.isArray(ids)) {
      selectedIds.push(...ids);
    }
  });

  selectedConfigIds.value = selectedIds;
};

// 设置默认配置
const setDefaultConfig = () => {
  const isRecharge = activeKey.value === '1';
  const defaultConfigs = isRecharge
    ? [
        {
          id: 'egold_1',
          os: 1,
          recharge_type: 1,
          step: 1,
          title: '安卓胡萝卜',
          children: [
            { type_num: 0, title: '胡萝卜', money: '6.00', id: '1_1' },
          ],
          children_type: 1,
        },
        {
          id: 'golden_turnip_1',
          os: 1,
          recharge_type: 1,
          step: 1,
          title: '安卓金萝卜',
          children: [],
          children_type: 2,
        },
        {
          id: 'egold_2',
          os: 2,
          recharge_type: 1,
          step: 2,
          title: 'IOS胡萝卜',
          children: [],
          children_type: 1,
        },
        {
          id: 'golden_turnip_2',
          os: 2,
          recharge_type: 1,
          step: 2,
          title: 'IOS金萝卜',
          children: [],
          children_type: 2,
        },
      ]
    : [
        {
          id: 'album_vip_1',
          os: 1,
          recharge_type: 2,
          step: 1,
          title: '安卓 VIP广播剧',
          children: [],
          children_type: 3,
        },
        {
          id: 'novel_vip_1',
          os: 1,
          recharge_type: 2,
          step: 1,
          title: '安卓 VIP小说',
          children: [],
          children_type: 5,
        },
        {
          id: 'svip_1',
          os: 1,
          recharge_type: 2,
          step: 1,
          title: '安卓 SVIP',
          children: [],
          children_type: 4,
        },
        {
          id: 'album_vip_2',
          os: 2,
          recharge_type: 2,
          step: 2,
          title: 'IOS VIP广播剧',
          children: [],
          children_type: 3,
        },
        {
          id: 'novel_vip_2',
          os: 2,
          recharge_type: 2,
          step: 2,
          title: 'IOS VIP小说',
          children: [],
          children_type: 5,
        },
        {
          id: 'svip_2',
          os: 2,
          recharge_type: 2,
          step: 2,
          title: 'IOS SVIP',
          children: [],
          children_type: 4,
        },
      ];

  configList.value = defaultConfigs;
};

// 计算属性
const allSteps = computed(() =>
  [...new Set(configList.value.map((item) => item.step))].sort(),
);

const currentStepConfigs = computed(() =>
  configList.value.filter((item) => item.step === currentStep.value),
);

const isLastStep = computed(
  () => allSteps.value.indexOf(currentStep.value) === allSteps.value.length - 1,
);

const canSubmit = computed(
  () => selectedConfigIds.value.length > 0 && configName.value.trim(),
);

// 事件处理
const handleStepChange = (direction: 'next' | 'prev') => {
  const currentIndex = allSteps.value.indexOf(currentStep.value);
  if (direction === 'prev' && currentIndex > 0) {
    currentStep.value = allSteps.value[currentIndex - 1];
  } else if (direction === 'next' && currentIndex < allSteps.value.length - 1) {
    currentStep.value = allSteps.value[currentIndex + 1];
  }
};

const toggleConfigSelection = (id: string) => {
  const index = selectedConfigIds.value.indexOf(id);
  if (index === -1) {
    selectedConfigIds.value.push(id);
  } else {
    selectedConfigIds.value.splice(index, 1);
  }
};

// 提交处理
const handleSubmit = async () => {
  if (!configName.value.trim()) {
    message.error('请填写名字');
    return;
  }

  try {
    const currentRechargeType = Number.parseInt(activeKey.value);
    const mapping =
      CONFIG_MAPPINGS.SUBMIT[
        currentRechargeType as keyof typeof CONFIG_MAPPINGS.SUBMIT
      ];

    const selectedConfigs = configList.value.flatMap((config) =>
      config.children
        .filter((child: any) => selectedConfigIds.value.includes(child.id))
        .map((child: any) => ({ id: child.id, type: config.children_type })),
    );

    const ruleModuleData = Object.fromEntries(
      Object.entries(mapping)
        .map(([key, type]) => [
          key,
          selectedConfigs
            .filter((item) => item.type === type)
            .map((item) => item.id),
        ])
        .filter(([, ids]) => (ids as any[]).length > 0),
    );

    const submitData = {
      name: configName.value.trim(),
      recharge_type: currentRechargeType,
      rule_module: ruleModuleData,
    };

    await createAppRulesTemplateApi(submitData);

    router.push({
      name: 'AppRulesConfig',
      params: { activeKey: activeKey.value },
    });
  } catch (error) {
    console.error('提交失败:', error);
    message.error('提交失败，请重试');
  }
};

// 监听路由参数变化
watch(
  () => route.params,
  () => {
    if (route.name === 'AppRulesDetail') {
      fetchConfigList();
    }
  },
  { immediate: true },
);

onMounted(() => {
  fetchConfigList();
});
</script>

<template>
  <div class="p-2">
    <Card>
      <!-- 步骤指示器 -->
      <div class="mb-6">
        <Steps
          :current="allSteps.indexOf(currentStep) + 1"
          :items="allSteps.map((step) => ({ title: `第${step}步` }))"
        />
      </div>

      <!-- 步骤切换按钮 -->
      <div class="mb-6 flex justify-center gap-4">
        <Button
          :disabled="allSteps.indexOf(currentStep) === 0"
          @click="handleStepChange('prev')"
        >
          上一步
        </Button>
        <div class="text-lg font-semibold">第 {{ currentStep }} 步配置</div>
        <Button
          v-if="!isLastStep"
          :disabled="allSteps.indexOf(currentStep) === allSteps.length - 1"
          @click="handleStepChange('next')"
        >
          下一步
        </Button>
        <Button
          v-else
          type="primary"
          :disabled="!canSubmit"
          @click="handleSubmit"
        >
          提交
        </Button>
      </div>

      <!-- 配置名称输入 -->
      <div v-if="isLastStep" class="mb-6 flex justify-center">
        <div class="w-96">
          <div class="mb-2 text-center font-medium">配置名称</div>
          <Input
            v-model:value="configName"
            placeholder="请输入配置名称"
            size="large"
          />
        </div>
      </div>

      <!-- 当前步骤的配置列表 -->
      <div v-for="item in currentStepConfigs" :key="item.id" class="mb-8">
        <Banner :style="{ margin: '0' }" is-circle :title="item.title" />
        <Row :gutter="20">
          <Col :span="4" v-for="child in item.children" :key="child.id">
            <div
              class="relative flex cursor-pointer items-center justify-evenly rounded border py-6"
              :class="{ 'selected-card': selectedConfigIds.includes(child.id) }"
              @click="toggleConfigSelection(child.id)"
            >
              <div
                v-if="selectedConfigIds.includes(child.id)"
                class="checked-icon"
              >
                <img :src="checkedIcon" alt="已选中" />
              </div>
              <div class="flex flex-col items-center">
                <div>
                  充
                  <span class="text-2xl font-bold">
                    {{ child.money }}
                  </span>
                  元
                </div>
                <div class="mt-2">{{ child.type_num }} {{ child.title }}</div>
              </div>
            </div>
          </Col>
        </Row>
      </div>

      <!-- 选中状态统计 -->
      <div class="mt-6 rounded bg-gray-50 p-4">
        <div class="text-sm text-gray-600">
          当前已选中 {{ selectedConfigIds.length }} 个配置项
          <span v-if="selectedConfigIds.length > 0">
            （ID: {{ selectedConfigIds.join(', ') }}）
          </span>
        </div>
      </div>
    </Card>
  </div>
</template>

<style scoped lang="less">
.checked-icon {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  z-index: 100;
  pointer-events: none;

  img {
    width: 60px;
    height: 60px;
    opacity: 0.5;
    filter: drop-shadow(0 4px 8px rgba(0, 0, 0, 0.2));
  }
}

.selected-card {
  border: 2px solid #1890ff;
  box-shadow: 0 4px 12px rgba(24, 144, 255, 0.3);
}
</style>
