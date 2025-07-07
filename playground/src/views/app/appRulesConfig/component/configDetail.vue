<script setup lang="ts">
import { computed, nextTick, onMounted, ref, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';

import { Button, Card, Col, Input, message, Row, Steps } from 'ant-design-vue';

import {
  createAppRulesTemplateApi,
  getAppRulesListApi,
  updateAppRulesTemplateApi,
} from '#/api';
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

// 从路由query获取参数 - 添加安全检查
const activeKey = computed(() => {
  try {
    const key = route?.query?.activeKey as string;
    return ['1', '2'].includes(key) ? key : '1'; // 默认为1，确保值有效
  } catch (error) {
    console.error('获取activeKey失败:', error);
    return '1';
  }
});

const ruleModule = computed(() => {
  try {
    const ruleModuleParam = route.query.ruleModule as string;
    if (!ruleModuleParam) return null;

    const parsed = JSON.parse(ruleModuleParam);
    return parsed && typeof parsed === 'object' ? parsed : null;
  } catch (error) {
    console.warn('解析ruleModule失败:', error);
    return null;
  }
});

const configNameParam = computed(() => {
  try {
    const name = route.query.configName as string;
    return typeof name === 'string' ? name : '';
  } catch (error) {
    console.error('获取configName失败:', error);
    return '';
  }
});

// 工具函数 - 添加防报错
const formatMoney = (cents: any): string => {
  try {
    const amount = Number(cents);
    if (Number.isNaN(amount)) return '0.00';
    return Math.max(0, amount).toFixed(2);
  } catch (error) {
    console.error('格式化金额失败:', error, cents);
    return '0.00';
  }
};

const formatDuration = (seconds: any): string => {
  try {
    const secondsNum = Number(seconds);
    if (Number.isNaN(secondsNum)) return '1个月';

    const monthsInSeconds = 30 * 24 * 60 * 60;
    const months = Math.round(Math.max(0, secondsNum) / monthsInSeconds);
    return months > 0 ? `${months}个月` : '1个月';
  } catch (error) {
    console.error('格式化时长失败:', error, seconds);
    return '1个月';
  }
};

// 配置常量
const CONFIG_MAPPINGS = {
  SUBMIT: {
    1: {
      android: { egold: 1, golden_turnip: 2 },
      ios: { egold: 1, golden_turnip: 2 },
    },
    2: {
      android: { album_vip: 3, novel_vip: 5, svip: 4 },
      ios: { album_vip: 3, novel_vip: 5, svip: 4 },
    },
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

// 获取配置列表 - 添加防报错
const fetchConfigList = async () => {
  try {
    const response = await getAppRulesListApi({
      recharge_type: Number(activeKey.value),
    });
    const items = Array.isArray(response?.items) ? response.items : [];

    const currentRechargeType = activeKey.value === '1' ? 1 : 2;

    const filteredItems = items.filter(
      (item: any) =>
        item &&
        typeof item === 'object' &&
        Number(item.recharge_type) === currentRechargeType,
    );

    const osGroups = new Map<number, any[]>();
    filteredItems.forEach((item: any) => {
      try {
        const osKey = Number(item.os);
        if (Number.isNaN(osKey)) return;

        if (!osGroups.has(osKey)) osGroups.set(osKey, []);
        osGroups.get(osKey)!.push(item);
      } catch (itemError) {
        console.warn('处理单个配置项失败:', itemError, item);
      }
    });

    const groupedConfigs = buildConfigStructure(osGroups, currentRechargeType);
    configList.value = Array.isArray(groupedConfigs) ? groupedConfigs : [];

    // 确保在configList设置完成后处理回显数据
    await nextTick();
    handleDataEcho();
  } catch (error) {
    console.error('获取配置列表失败:', error);
    setDefaultConfig();
    // 即使使用默认配置，也要处理回显
    await nextTick();
    handleDataEcho();
  }
};

// 构建配置结构 - 添加防报错
const buildConfigStructure = (
  osGroups: Map<number, any[]>,
  rechargeType: number,
) => {
  try {
    const groupedConfigs: any[] = [];
    const configsKey = rechargeType as keyof typeof CONFIG_MAPPINGS.TYPES;
    const typeConfigs = CONFIG_MAPPINGS.TYPES[configsKey];

    if (!typeConfigs || !Array.isArray(typeConfigs.configs)) {
      console.warn('无效的配置映射:', rechargeType);
      return [];
    }

    const configs = typeConfigs.configs;

    osGroups.forEach((osItems, osKey) => {
      try {
        if (!Array.isArray(osItems)) return;

        configs.forEach(({ defaultValue, idPrefix, title, type }) => {
          try {
            const filteredItems = osItems.filter(
              (item: any) =>
                item &&
                typeof item === 'object' &&
                Number(item.children_type) === type,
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
              children: filteredItems.map((item: any) => {
                try {
                  return {
                    type_num: isRecharge
                      ? Number(item.type_num) || defaultValue
                      : formatDuration(item.type_num || defaultValue),
                    title: item.desc,
                    money: formatMoney(item.money),
                    id: item.id || `${type}_${Date.now()}_${Math.random()}`,
                  };
                } catch (childError) {
                  console.warn('处理子配置项失败:', childError, item);
                  return {
                    type_num: isRecharge
                      ? defaultValue
                      : formatDuration(defaultValue),
                    title,
                    money: '0.00',
                    id: `error_${Date.now()}_${Math.random()}`,
                  };
                }
              }),
              children_type: type,
            });
          } catch (configError) {
            console.warn('处理配置项失败:', configError, {
              idPrefix,
              title,
              type,
            });
          }
        });
      } catch (osError) {
        console.warn('处理OS组失败:', osError, osKey);
      }
    });

    return groupedConfigs;
  } catch (error) {
    console.error('构建配置结构失败:', error);
    return [];
  }
};

// 处理回显数据 - 添加防报错和改进逻辑
const handleDataEcho = () => {
  try {
    const ruleModuleValue = ruleModule.value;
    if (!ruleModuleValue || typeof ruleModuleValue !== 'object') {
      return;
    }

    const configNameValue = configNameParam.value;
    if (typeof configNameValue === 'string') {
      configName.value = configNameValue;
    }

    const selectedIds: string[] = [];

    // 处理新的嵌套结构 android/ios -> 具体类型
    if (ruleModuleValue.android || ruleModuleValue.ios) {
      // 新的嵌套结构
      ['android', 'ios'].forEach((platform) => {
        const platformData = ruleModuleValue[platform];
        if (platformData && typeof platformData === 'object') {
          Object.entries(platformData).forEach(([key, ids]: [string, any]) => {
            try {
              if (Array.isArray(ids)) {
                const validIds = ids.filter(
                  (id) => id !== null && id !== undefined,
                );
                selectedIds.push(...validIds.map(String));
              }
            } catch (valueError) {
              console.warn('处理回显值失败:', valueError, key, ids);
            }
          });
        }
      });
    } else {
      // 旧的扁平结构，为了兼容性保留
      Object.entries(ruleModuleValue).forEach(([key, ids]: [string, any]) => {
        try {
          if (Array.isArray(ids)) {
            const validIds = ids.filter(
              (id) => id !== null && id !== undefined,
            );
            selectedIds.push(...validIds.map(String));
          }
        } catch (valueError) {
          console.warn('处理回显值失败:', valueError, key, ids);
        }
      });
    }

    if (selectedIds.length > 0) {
      selectedConfigIds.value = selectedIds;
    }
  } catch (error) {
    console.error('处理回显数据失败:', error);
  }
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

// 计算属性 - 添加防报错
const allSteps = computed(() => {
  try {
    const list = Array.isArray(configList.value) ? configList.value : [];
    const steps = [
      ...new Set(
        list
          .map((item) => item && Number(item.step))
          .filter((step) => !Number.isNaN(step)),
      ),
    ];
    return steps.sort((a, b) => a - b);
  } catch (error) {
    console.error('计算步骤列表失败:', error);
    return [];
  }
});

const currentStepConfigs = computed(() => {
  try {
    const list = Array.isArray(configList.value) ? configList.value : [];
    return list.filter(
      (item) => item && Number(item.step) === currentStep.value,
    );
  } catch (error) {
    console.error('计算当前步骤配置失败:', error);
    return [];
  }
});

// 计算当前步骤是否有选中的配置项
const currentStepHasSelection = computed(() => {
  try {
    const currentConfigs = currentStepConfigs.value;
    const selectedIds = Array.isArray(selectedConfigIds.value)
      ? selectedConfigIds.value
      : [];

    // 检查当前步骤的所有配置项中是否有被选中的
    return currentConfigs.some((config) => {
      if (!config || !Array.isArray(config.children)) return false;
      return config.children.some(
        (child: any) => child && selectedIds.includes(String(child.id)),
      );
    });
  } catch (error) {
    console.error('计算当前步骤选择状态失败:', error);
    return false;
  }
});

// 检查所有档位是否都有选中项（每个配置组至少选一个）
const allConfigGroupsHaveSelection = computed(() => {
  try {
    const selectedIds = Array.isArray(selectedConfigIds.value)
      ? selectedConfigIds.value
      : [];
    const configListValue = Array.isArray(configList.value)
      ? configList.value
      : [];

    // 检查每个配置组是否都至少有一个选中项
    return configListValue.every((config) => {
      if (
        !config ||
        !Array.isArray(config.children) ||
        config.children.length === 0
      ) {
        return true; // 如果配置组没有子项，则视为满足条件
      }

      // 检查这个配置组下是否有至少一个子项被选中
      return config.children.some(
        (child: any) => child && selectedIds.includes(String(child.id)),
      );
    });
  } catch (error) {
    console.error('计算所有配置组选择状态失败:', error);
    return false;
  }
});

// 获取未选择的档位列表
const unselectedConfigGroups = computed(() => {
  try {
    const selectedIds = Array.isArray(selectedConfigIds.value)
      ? selectedConfigIds.value
      : [];
    const configListValue = Array.isArray(configList.value)
      ? configList.value
      : [];

    return configListValue.filter((config) => {
      if (
        !config ||
        !Array.isArray(config.children) ||
        config.children.length === 0
      ) {
        return false; // 没有子项的配置组不算未选择
      }

      // 检查这个配置组下是否没有任何子项被选中
      return !config.children.some(
        (child: any) => child && selectedIds.includes(String(child.id)),
      );
    });
  } catch (error) {
    console.error('计算未选择配置组失败:', error);
    return [];
  }
});

const isLastStep = computed(() => {
  try {
    const allStepsValue = allSteps.value;
    if (!Array.isArray(allStepsValue) || allStepsValue.length === 0)
      return true;

    const currentIndex = allStepsValue.indexOf(currentStep.value);
    return currentIndex === allStepsValue.length - 1;
  } catch (error) {
    console.error('计算是否最后一步失败:', error);
    return true;
  }
});

const canSubmit = computed(() => {
  try {
    const hasSelectedConfigs =
      Array.isArray(selectedConfigIds.value) &&
      selectedConfigIds.value.length > 0;
    const hasConfigName =
      typeof configName.value === 'string' &&
      configName.value.trim().length > 0;
    // 添加所有步骤都有选中项的检查
    return (
      hasSelectedConfigs && hasConfigName && allConfigGroupsHaveSelection.value
    );
  } catch (error) {
    console.error('计算是否可提交失败:', error);
    return false;
  }
});

// 事件处理 - 添加防报错
const handleStepChange = (direction: 'next' | 'prev') => {
  try {
    const allStepsValue = allSteps.value;
    if (!Array.isArray(allStepsValue) || allStepsValue.length === 0) {
      console.warn('步骤列表为空');
      return;
    }

    const currentIndex = allStepsValue.indexOf(currentStep.value);
    if (currentIndex === -1) {
      console.warn('当前步骤不在步骤列表中');
      return;
    }

    if (direction === 'prev' && currentIndex > 0) {
      currentStep.value = allStepsValue[currentIndex - 1];
    } else if (
      direction === 'next' &&
      currentIndex < allStepsValue.length - 1
    ) {
      // 检查当前步骤是否有选中项，如果没有则不允许进入下一步
      if (!currentStepHasSelection.value) {
        message.warning('请至少选择一个配置项后再进入下一步');
        return;
      }
      currentStep.value = allStepsValue[currentIndex + 1];
    }
  } catch (error) {
    console.error('步骤切换失败:', error, direction);
  }
};

const toggleConfigSelection = (id: number | string) => {
  try {
    if (!id && id !== 0) {
      console.warn('无效的配置ID:', id);
      return;
    }

    // 将ID统一转换为字符串进行处理
    const idStr = String(id);
    const currentIds = Array.isArray(selectedConfigIds.value)
      ? selectedConfigIds.value
      : [];
    const index = currentIds.indexOf(idStr);

    selectedConfigIds.value =
      index === -1
        ? [...currentIds, idStr] // 添加新配置项：直接追加到数组末尾，保持点击顺序
        : currentIds.filter((_, i) => i !== index); // 移除配置项：从数组中删除该ID
  } catch (error) {
    console.error('切换配置选择失败:', error, id);
  }
};

// 提交处理 - 添加防报错
const handleSubmit = async () => {
  try {
    const trimmedName = configName.value?.trim();
    if (!trimmedName) {
      message.error('请填写名字');
      return;
    }

    const currentRechargeType = Number.parseInt(activeKey.value);
    if (
      Number.isNaN(currentRechargeType) ||
      ![1, 2].includes(currentRechargeType)
    ) {
      message.error('无效的充值类型');
      return;
    }

    // 检查每个步骤是否都有选中项
    if (!allConfigGroupsHaveSelection.value) {
      const missingGroups = unselectedConfigGroups.value.map(
        (config) => config.title,
      );

      if (missingGroups.length > 0) {
        message.error(
          `【${missingGroups.join('】、【')}】档位还未选择配置项，请确保每个档位都至少选择一个配置项`,
        );
        return;
      }
    }

    const mappingKey =
      currentRechargeType as keyof typeof CONFIG_MAPPINGS.SUBMIT;
    const mapping = CONFIG_MAPPINGS.SUBMIT[mappingKey];

    if (!mapping || typeof mapping !== 'object') {
      message.error('配置映射不存在');
      return;
    }

    const configListValue = Array.isArray(configList.value)
      ? configList.value
      : [];
    const selectedIdsValue = Array.isArray(selectedConfigIds.value)
      ? selectedConfigIds.value
      : [];

    if (selectedIdsValue.length === 0) {
      message.error('请至少选择一个配置项');
      return;
    }

    const selectedConfigs = selectedIdsValue
      .map((selectedId) => {
        try {
          // 在 configList 中查找对应的配置项
          for (const config of configListValue) {
            if (!config || !Array.isArray(config.children)) continue;

            const child = config.children.find(
              (child: any) => child && String(child.id) === selectedId,
            );

            if (child) {
              return {
                id: child.id,
                os: Number(config.os) || 1,
                type: Number(config.children_type) || 0,
              };
            }
          }
          return null;
        } catch (configError) {
          console.warn('处理配置项失败:', configError, selectedId);
          return null;
        }
      })
      .filter((item) => item !== null);

    // 创建新的嵌套数据结构
    const ruleModuleData: any = {
      android: {},
      ios: {},
    };

    // 按平台分组处理配置
    ['android', 'ios'].forEach((platform) => {
      const platformKey = platform as keyof typeof mapping;
      const platformMapping = mapping[platformKey];

      if (!platformMapping || typeof platformMapping !== 'object') return;

      const osValue = platform === 'android' ? 1 : 2;

      Object.entries(platformMapping).forEach(([key, type]) => {
        try {
          const filteredIds = selectedConfigs
            .filter(
              (item) =>
                item &&
                Number(item.type) === Number(type) &&
                Number(item.os) === osValue,
            )
            .map((item) => item.id)
            .filter((id) => id !== null && id !== undefined);

          if (filteredIds.length > 0) {
            ruleModuleData[platform][key] = filteredIds;
          }
        } catch (entryError) {
          console.warn('处理映射条目失败:', entryError, key, type);
        }
      });
    });

    const submitData = {
      name: trimmedName,
      recharge_type: currentRechargeType,
      rule_module: ruleModuleData,
    };

    // 判断是编辑还是创建：如果route.query中有ruleModule参数，则是编辑
    const isEdit = !!route.query.ruleModule;

    if (isEdit) {
      // 编辑模式：从route.query中获取配置ID
      const configId = route.query.configId as string;
      if (!configId) {
        message.error('缺少配置ID，无法编辑');
        return;
      }
      await updateAppRulesTemplateApi(submitData as any, Number(configId));
      message.success('配置更新成功');
    } else {
      // 创建模式
      await createAppRulesTemplateApi(submitData);
      message.success('配置创建成功');
    }

    router.push({
      name: 'AppRulesConfig',
      query: { activeKey: activeKey.value },
    });
  } catch (error) {
    console.error('提交失败:', error);
    message.error('提交失败，请重试');
  }
};

// 监听路由参数变化 - 添加防报错
watch(
  () => route.query,
  () => {
    try {
      if (route.name === 'AppRulesDetail') {
        fetchConfigList();
      }
    } catch (error) {
      console.error('路由参数变化处理失败:', error);
    }
  },
  { immediate: true },
);

onMounted(() => {
  try {
    fetchConfigList();
  } catch (error) {
    console.error('组件挂载时获取配置失败:', error);
  }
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

      <!-- 当前步骤选择状态提示 -->
      <div class="mb-4 flex justify-center">
        <div class="rounded bg-blue-50 px-4 py-2 text-sm">
          <div class="mb-2 font-medium text-blue-800">
            第{{ currentStep }}步档位选择状态：
          </div>
          <div class="flex flex-wrap gap-2">
            <span
              v-for="config in currentStepConfigs"
              :key="config.id"
              class="rounded px-2 py-1 text-xs"
              :class="[
                (() => {
                  if (
                    !config ||
                    !Array.isArray(config.children) ||
                    config.children.length === 0
                  ) {
                    return 'bg-gray-200 text-gray-600';
                  }
                  const hasSelection = config.children.some(
                    (child: any) =>
                      child && selectedConfigIds.includes(String(child.id)),
                  );
                  return hasSelection
                    ? 'bg-green-200 text-green-800'
                    : 'bg-red-200 text-red-800';
                })(),
              ]"
            >
              {{ config.title
              }}{{
                (() => {
                  if (
                    !config ||
                    !Array.isArray(config.children) ||
                    config.children.length === 0
                  ) {
                    return '(无配置项)';
                  }
                  const hasSelection = config.children.some(
                    (child: any) =>
                      child && selectedConfigIds.includes(String(child.id)),
                  );
                  return hasSelection ? '(已选择)' : '(未选择)';
                })()
              }}
            </span>
          </div>
        </div>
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
              :class="{
                'selected-card': selectedConfigIds.includes(String(child.id)),
              }"
              @click="toggleConfigSelection(child.id)"
            >
              <div
                v-if="selectedConfigIds.includes(String(child.id))"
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
                <div class="mt-2">{{ child.title }}</div>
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

        <!-- 每个档位的选择状态 -->
        <div class="mt-3">
          <div class="mb-2 text-sm font-medium text-gray-700">
            各档位选择状态：
          </div>
          <div class="flex flex-wrap gap-2">
            <div
              v-for="config in configList"
              :key="config.id"
              class="rounded px-2 py-1 text-xs"
              :class="[
                (() => {
                  if (
                    !config ||
                    !Array.isArray(config.children) ||
                    config.children.length === 0
                  ) {
                    return 'bg-gray-100 text-gray-500'; // 无子项的配置组
                  }
                  const hasSelection = config.children.some(
                    (child: any) =>
                      child && selectedConfigIds.includes(String(child.id)),
                  );
                  return hasSelection
                    ? 'bg-green-100 text-green-700'
                    : 'bg-red-100 text-red-700';
                })(),
              ]"
            >
              {{ config.title }}：{{
                (() => {
                  if (
                    !config ||
                    !Array.isArray(config.children) ||
                    config.children.length === 0
                  ) {
                    return '无配置项';
                  }
                  const hasSelection = config.children.some(
                    (child: any) =>
                      child && selectedConfigIds.includes(String(child.id)),
                  );
                  return hasSelection ? '已选择' : '未选择';
                })()
              }}
            </div>
          </div>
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
