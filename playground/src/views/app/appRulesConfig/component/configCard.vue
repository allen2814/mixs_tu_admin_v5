<script setup lang="ts">
import { computed, ref, watch } from 'vue';
import { useRouter } from 'vue-router';

import { useVbenModal } from '@vben/common-ui';

import { Button, Card, CardGrid, Col, Row } from 'ant-design-vue';

import { putAppRulesTemplateStatusApi } from '#/api';
import checkedIcon from '#/assets/images/checked.png';
import vipImage from '#/assets/images/vip.png';

import ExtraModal from './modal.vue';

interface CarrotRechargeOption {
  carrot: number;
  carrotPrice: string;
  goldCarrot: number;
  goldCarrotPrice: string;
  price: string;
  showTag: boolean;
  tagBgColor: string;
  tagText: string;
}

interface ButtonConfig {
  activeColor: string;
  borderRadius: string;
  description?: string;
  height: string;
  inactiveColor: string;
  label: string;
  textActiveColor: string;
  textInactiveColor: string;
  value: string;
  width: string;
}

interface BaseConfigItem {
  content: string;
  id: number | string;
  is_default?: number;
  status?: number;
  title: string;
}

interface MemberRechargeOption {
  albumVipPrice: string; // VIP 广播剧价格
  albumVipTitle: string; // VIP 广播剧标题
  novelVipPrice: string; // VIP 小说价格
  novelVipTitle: string; // VIP 小说标题
  oldPrice: string;
  oldPriceFooter?: boolean;
  price: string;
  showFooterPrice?: boolean;
  showTag: boolean;
  svipPrice: string; // SVIP价格
  svipTitle: string; // SVIP标题
  tagBgColor: string;
  tagText: string;
  title: string;
}

interface MemberConfigItem extends BaseConfigItem {
  album_vip?: number[];
  novel_vip?: number[];
  platformType: 'android' | 'ios';
  rechargeOptions: MemberRechargeOption[];
  rechargeType: 'albumVip' | 'storyVip' | 'svip';
  svip?: number[];
}

interface RechargeConfigItem extends BaseConfigItem {
  egold?: number[];
  golden_turnip?: number[];
  platformType: 'android' | 'ios';
  rechargeOptions: CarrotRechargeOption[];
  rechargeType: 'carrot' | 'goldCarrot';
}

const props = defineProps<{
  activeKey: string;
  containerStyle?: {
    backgroundColor: string;
    borderRadius: string;
  };
  memberConfigList: MemberConfigItem[];
  memberSwitchButtons: ButtonConfig[];
  platformSwitchButtons: ButtonConfig[];
  rechargeConfigList: RechargeConfigItem[];
  rechargeSwitchButtons: ButtonConfig[];
  reload: () => void;
}>();

const emit = defineEmits<{
  updateMemberConfig: [index: number, config: MemberConfigItem];
  updateRechargeConfig: [index: number, config: RechargeConfigItem];
}>();

// 常量定义
const RECHARGE_TYPES = {
  CARROT: 'carrot',
  GOLD_CARROT: 'goldCarrot',
} as const;

const DEFAULT_STYLES = {
  BORDER_RADIUS: '10px 10px 10px 10px',
  MEMBER_BG: '#d9d9d9',
  RECHARGE_BG: '#ffede2',
} as const;

const RECHARGE_DESCRIPTIONS = {
  [RECHARGE_TYPES.CARROT]: '用于投喂剧集、小说、角色等',
  [RECHARGE_TYPES.GOLD_CARROT]: '用于购买剧集、小说、周边等',
} as const;

const router = useRouter();

// 选中的配置ID
const selectedConfigId = ref<null | number | string>(null);

// 根据 activeKey 计算当前配置列表
const configList = computed(() => {
  try {
    if (props.activeKey === '2') {
      return Array.isArray(props.memberConfigList)
        ? props.memberConfigList
        : [];
    }
    return Array.isArray(props.rechargeConfigList)
      ? props.rechargeConfigList
      : [];
  } catch (error) {
    console.error('获取配置列表失败:', error);
    return [];
  }
});

// 计算应该选中的配置项
const autoSelectedConfigId = computed(() => {
  try {
    const array = configList.value;

    if (!Array.isArray(array) || array.length === 0) {
      return null;
    }

    // 先找 is_default 和 status 不相等的配置项
    const notEqualItem = array.find(
      (item) =>
        item &&
        typeof item === 'object' &&
        item.status !== undefined &&
        item.is_default !== undefined &&
        item.status !== item.is_default,
    );

    // 如果找到不相等的，选中它
    if (notEqualItem) {
      return notEqualItem.id || null;
    }

    // 如果没有不相等的，选中 is_default 为 1 的配置项
    const defaultItem = array.find((item) => item && item.is_default === 1);
    return defaultItem?.id || null;
  } catch (error) {
    console.error('计算自动选中配置失败:', error);
    return null;
  }
});

// 监听自动选中的配置变化
watch(
  autoSelectedConfigId,
  (newId) => {
    try {
      if (newId !== null && newId !== undefined) {
        selectedConfigId.value = newId;
      }
    } catch (error) {
      console.error('设置选中配置失败:', error);
    }
  },
  { immediate: true },
);

// 点击配置卡片
const handleConfigClick = async (configId: number | string) => {
  try {
    if (configId !== null && configId !== undefined) {
      // 获取当前选中的配置项
      const currentConfig = configList.value.find(
        (item) => item.id === selectedConfigId.value,
      );
      // 获取目标配置项
      const targetConfig = configList.value.find(
        (item) => item.id === configId,
      );

      // 只有从非默认配置切换到默认配置时不显示弹窗，其他情况都显示弹窗
      if (currentConfig?.is_default !== 1 && targetConfig?.is_default === 1) {
        // 从非默认配置切换到默认配置：直接切换，不显示弹窗
        selectedConfigId.value = configId;
        await putAppRulesTemplateStatusApi(Number(configId), {});
        props.reload();
      } else {
        // 其他所有情况：显示弹窗进行模板切换
        openModal(false, targetConfig);
      }
    }
  } catch (error) {
    console.error('处理配置点击失败:', error);
  }
};

// 根据ID获取充值选项 - 添加类型过滤和平台过滤
const getRechargeOptionsById = (configId: number | string) => {
  try {
    if (!configId) return [];

    const config = configList.value.find(
      (item) => item && item.id === configId,
    );
    if (!config || !Array.isArray(config.rechargeOptions)) return [];

    // 根据当前选择的平台类型过滤选项
    const currentPlatform = config.platformType || 'android';

    // 如果是会员配置，需要根据rechargeType过滤选项
    if (isMemberConfig.value) {
      return config.rechargeOptions.filter((option: any) => {
        // 首先检查平台是否匹配（如果选项有平台信息）
        if (option.platform && option.platform !== currentPlatform) {
          return false;
        }

        switch (config.rechargeType) {
          case 'albumVip': {
            // 必须有价格或标题，且价格不为空字符串
            return (
              (option.albumVipPrice && option.albumVipPrice !== '') ||
              (option.albumVipTitle && option.albumVipTitle !== '')
            );
          }
          case 'storyVip': {
            return (
              (option.novelVipPrice && option.novelVipPrice !== '') ||
              (option.novelVipTitle && option.novelVipTitle !== '')
            );
          }
          case 'svip': {
            return (
              (option.svipPrice && option.svipPrice !== '') ||
              (option.svipTitle && option.svipTitle !== '')
            );
          }
          default: {
            return false;
          }
        }
      });
    }

    // 充值配置：根据rechargeType和平台过滤选项
    return config.rechargeOptions.filter((option: any) => {
      // 首先检查平台是否匹配（如果选项有平台信息）
      if (option.platform && option.platform !== currentPlatform) {
        return false;
      }

      switch (config.rechargeType) {
        case 'carrot': {
          // 胡萝卜类型：检查carrot和carrotPrice是否有效
          return (
            option.carrot &&
            option.carrot > 0 &&
            option.carrotPrice &&
            option.carrotPrice !== '' &&
            option.carrotPrice !== '0' &&
            option.carrotPrice !== '0.00'
          );
        }
        case 'goldCarrot': {
          // 金萝卜类型：检查goldCarrot和goldCarrotPrice是否有效
          return (
            option.goldCarrot &&
            option.goldCarrot > 0 &&
            option.goldCarrotPrice &&
            option.goldCarrotPrice !== '' &&
            option.goldCarrotPrice !== '0' &&
            option.goldCarrotPrice !== '0.00'
          );
        }
        default: {
          return false;
        }
      }
    });
  } catch (error) {
    console.error('获取充值选项失败:', error, configId);
    return [];
  }
};

// 是否是会员配置
const isMemberConfig = computed(() => props.activeKey === '2');

// 根据类型获取当前的切换按钮配置
const currentSwitchButtons = computed(() => {
  return isMemberConfig.value
    ? props.memberSwitchButtons
    : props.rechargeSwitchButtons;
});

// 平台切换按钮配置
const defaultPlatformButtons: ButtonConfig[] = [
  {
    activeColor: '#ffffff',
    borderRadius: '10px 0 0 10px',
    height: '50px',
    inactiveColor: '#f0f0f0',
    label: '安卓',
    textActiveColor: '#1890ff',
    textInactiveColor: '#9ca3af',
    value: 'android',
    width: '100%',
  },
  {
    activeColor: '#ffffff',
    borderRadius: '0 10px 10px 0',
    height: '50px',
    inactiveColor: '#f0f0f0',
    label: 'iOS',
    textActiveColor: '#1890ff',
    textInactiveColor: '#9ca3af',
    value: 'ios',
    width: '100%',
  },
];

// 使用props中的平台按钮或默认值
const currentPlatformButtons = computed(() => {
  return props.platformSwitchButtons || defaultPlatformButtons;
});

// 根据类型获取容器样式
const currentContainerStyle = computed(() => {
  return (
    props.containerStyle || {
      backgroundColor: isMemberConfig.value
        ? DEFAULT_STYLES.MEMBER_BG
        : DEFAULT_STYLES.RECHARGE_BG,
      borderRadius: DEFAULT_STYLES.BORDER_RADIUS,
    }
  );
});

// 平台容器样式
const platformContainerStyle = computed(() => {
  return {
    backgroundColor: '#f8f9fa',
    borderRadius: '10px 10px 10px 10px',
  };
});

// 根据充值类型，获取充值金额描述
const getRechargeAmount = (rechargeType: string) =>
  RECHARGE_DESCRIPTIONS[rechargeType as keyof typeof RECHARGE_DESCRIPTIONS] ||
  '';

// 切换充值类型 - 会员配置
const handleMemberRechargeTypeChange = (
  type: string,
  configId: number | string,
) => {
  const configIndex = props.memberConfigList.findIndex(
    (item) => item.id === configId,
  );
  const originalConfig = props.memberConfigList[configIndex];
  if (originalConfig) {
    const config: MemberConfigItem = {
      content: originalConfig.content,
      id: originalConfig.id,
      platformType: originalConfig.platformType,
      rechargeOptions: originalConfig.rechargeOptions,
      rechargeType: type as 'albumVip' | 'storyVip' | 'svip',
      title: originalConfig.title,
    };
    emit('updateMemberConfig', configIndex, config);
  }
};

// 切换充值类型 - 萝卜配置
const handleCarrotRechargeTypeChange = (
  type: string,
  configId: number | string,
) => {
  const configIndex = props.rechargeConfigList.findIndex(
    (item) => item.id === configId,
  );
  const originalConfig = props.rechargeConfigList[configIndex];
  if (originalConfig) {
    const config: RechargeConfigItem = {
      content: originalConfig.content,
      id: originalConfig.id,
      platformType: originalConfig.platformType,
      rechargeOptions: originalConfig.rechargeOptions,
      rechargeType: type as 'carrot' | 'goldCarrot',
      title: originalConfig.title,
    };
    emit('updateRechargeConfig', configIndex, config);
  }
};

// 切换平台类型 - 会员配置
const handleMemberPlatformTypeChange = (
  type: string,
  configId: number | string,
) => {
  const configIndex = props.memberConfigList.findIndex(
    (item) => item.id === configId,
  );
  const originalConfig = props.memberConfigList[configIndex];
  if (originalConfig) {
    const config: MemberConfigItem = {
      ...originalConfig,
      platformType: type as 'android' | 'ios',
    };
    emit('updateMemberConfig', configIndex, config);
  }
};

// 切换平台类型 - 萝卜配置
const handleRechargePlatformTypeChange = (
  type: string,
  configId: number | string,
) => {
  const configIndex = props.rechargeConfigList.findIndex(
    (item) => item.id === configId,
  );
  const originalConfig = props.rechargeConfigList[configIndex];
  if (originalConfig) {
    const config: RechargeConfigItem = {
      ...originalConfig,
      platformType: type as 'android' | 'ios',
    };
    emit('updateRechargeConfig', configIndex, config);
  }
};

// 统一的充值类型切换处理
const handleRechargeTypeChange = (
  type: string,
  configId: number | string,
  event: Event,
) => {
  event.stopPropagation(); // 阻止事件冒泡
  if (isMemberConfig.value) {
    handleMemberRechargeTypeChange(type, configId);
  } else {
    handleCarrotRechargeTypeChange(type, configId);
  }
};

// 统一的平台类型切换处理
const handlePlatformTypeChange = (
  type: string,
  configId: number | string,
  event: Event,
) => {
  event.stopPropagation(); // 阻止事件冒泡
  if (isMemberConfig.value) {
    handleMemberPlatformTypeChange(type, configId);
  } else {
    handleRechargePlatformTypeChange(type, configId);
  }
};

// 根据会员类型获取显示价格 - 添加价格格式化
const getDisplayPrice = (option: any, rechargeType: string) => {
  try {
    let price = '';
    switch (rechargeType) {
      case 'albumVip': {
        price = option.albumVipPrice || '';
        break;
      }
      case 'storyVip': {
        price = option.novelVipPrice || '';
        break;
      }
      case 'svip': {
        price = option.svipPrice || '';
        break;
      }
      default: {
        price = option.price || '';
        break;
      }
    }

    // 如果价格为空，返回默认值
    if (!price) return '0.00';

    // 如果价格已经是格式化后的字符串（小数点格式），直接返回
    if (typeof price === 'string' && price.includes('.')) {
      return price;
    }

    // 否则按照原来的逻辑处理（除以100）
    const numPrice = Number(price);
    if (Number.isNaN(numPrice) || numPrice === 0) return '0.00';
    return (numPrice / 100).toFixed(2);
  } catch (error) {
    console.error('获取显示价格失败:', error, option, rechargeType);
    return '0.00';
  }
};

// 根据会员类型获取显示标题 - 添加标题过滤
const getDisplayTitle = (option: any, rechargeType: string) => {
  try {
    switch (rechargeType) {
      case 'albumVip': {
        return option.albumVipTitle || '';
      }
      case 'storyVip': {
        return option.novelVipTitle || '';
      }
      case 'svip': {
        return option.svipTitle || '';
      }
      default: {
        return option.title || '';
      }
    }
  } catch (error) {
    console.error('获取显示标题失败:', error, option, rechargeType);
    return '';
  }
};

const [Modal, modalApi] = useVbenModal({
  connectedComponent: ExtraModal,
});

const openModal = (isUpdate?: boolean, row?: any) => {
  modalApi.setData({
    configId: row?.id,
    isUpdate,
    reload: props.reload,
    row,
  });
  modalApi.open();
};

// 编辑配置
const handleEditConfig = (
  event: Event,
  item: MemberConfigItem | RechargeConfigItem,
) => {
  event.stopPropagation(); // 阻止事件冒泡
  try {
    // 构建 ruleModule 数据 - 新的嵌套结构
    const ruleModule: any = {
      android: {},
      ios: {},
    };

    if (isMemberConfig.value) {
      // 会员配置：需要提取对应的三个数组
      const memberItem = item as MemberConfigItem;

      // 从 rechargeOptions 中提取对应的数组数据
      const rechargeOptions = memberItem.rechargeOptions || [];

      // 初始化三个数组
      let albumVipIds: any[] = [];
      let novelVipIds: any[] = [];
      let svipIds: any[] = [];

      // 遍历充值选项，提取对应的ID数组
      rechargeOptions.forEach((option: any) => {
        if (option.album_vip && Array.isArray(option.album_vip)) {
          albumVipIds = [...albumVipIds, ...option.album_vip];
        }
        if (option.novel_vip && Array.isArray(option.novel_vip)) {
          novelVipIds = [...novelVipIds, ...option.novel_vip];
        }
        if (option.svip && Array.isArray(option.svip)) {
          svipIds = [...svipIds, ...option.svip];
        }
      });

      // 根据平台类型分配数据
      const platformKey = memberItem.platformType || 'android';
      ruleModule[platformKey] = {
        album_vip: [...new Set(albumVipIds)], // 去重
        novel_vip: [...new Set(novelVipIds)], // 去重
        svip: [...new Set(svipIds)], // 去重
      };
    } else {
      // 充值配置：需要提取 egold 和 golden_turnip 数组
      const rechargeItem = item as RechargeConfigItem;

      // 从 rechargeOptions 中提取对应的数组数据
      const rechargeOptions = rechargeItem.rechargeOptions || [];

      // 初始化两个数组
      let egoldIds: any[] = [];
      let goldenTurnipIds: any[] = [];

      // 遍历充值选项，提取对应的ID数组
      rechargeOptions.forEach((option: any) => {
        if (option.egold && Array.isArray(option.egold)) {
          egoldIds = [...egoldIds, ...option.egold];
        }
        if (option.golden_turnip && Array.isArray(option.golden_turnip)) {
          goldenTurnipIds = [...goldenTurnipIds, ...option.golden_turnip];
        }
      });

      // 根据平台类型分配数据
      const platformKey = rechargeItem.platformType || 'android';
      ruleModule[platformKey] = {
        egold: [...new Set(egoldIds)], // 去重
        golden_turnip: [...new Set(goldenTurnipIds)], // 去重
      };
    }

    // 跳转到详情页，携带配置数据
    router.push({
      name: 'AppRulesDetail',
      query: {
        activeKey: props.activeKey,
        configId: String(item.id),
        configName: item.title,
        ruleModule: JSON.stringify(ruleModule),
      },
    });
  } catch (error) {
    console.error('编辑配置失败:', error);
  }
};
</script>

<template>
  <div style="padding: 20px" class="config-card">
    <Row :gutter="isMemberConfig ? 50 : 150">
      <Col
        :span="8"
        v-for="item in configList"
        :key="item.id"
        @click="handleConfigClick(item.id)"
      >
        <Card
          :title="item.title"
          :class="{ 'selected-card': selectedConfigId === item.id }"
          style="cursor: pointer"
          class="config-card-item"
          :key="item.title"
        >
          <template #extra>
            <Button type="link" @click="handleEditConfig($event, item)">
              编辑
            </Button>
          </template>
          <div v-if="selectedConfigId === item.id" class="checked-icon">
            <img :src="checkedIcon" alt="已选中" />
          </div>

          <!-- 会员配置：显示 VIP 图片 -->
          <div v-if="isMemberConfig" class="flex justify-center">
            <img :src="vipImage" alt="" class="w-3/4" />
          </div>

          <!-- 平台切换按钮：安卓/iOS -->
          <div
            class="mb-4 flex w-full items-center justify-center font-bold text-slate-400"
            :style="platformContainerStyle"
          >
            <Button
              v-for="button in currentPlatformButtons"
              :key="button.value"
              :value="button.value"
              class="border-0"
              :style="{
                backgroundColor:
                  item.platformType === button.value
                    ? button.activeColor
                    : button.inactiveColor,
                borderRadius: button.borderRadius,
                height: button.height,
                width: button.width,
              }"
              @click="handlePlatformTypeChange(button.value, item.id, $event)"
            >
              <span
                :class="
                  item.platformType === button.value ? '' : 'text-slate-400'
                "
                :style="{
                  color:
                    item.platformType === button.value
                      ? button.textActiveColor
                      : button.textInactiveColor,
                }"
              >
                <div class="text-base font-bold">{{ button.label }}</div>
              </span>
            </Button>
          </div>

          <!-- 动态切换按钮：基于配置数组生成 -->
          <div
            class="mb-4 flex w-full items-center justify-center font-bold text-slate-400"
            :style="currentContainerStyle"
          >
            <Button
              v-for="button in currentSwitchButtons"
              :key="button.value"
              :value="button.value"
              class="border-0"
              :style="{
                backgroundColor:
                  item.rechargeType === button.value
                    ? button.activeColor
                    : button.inactiveColor,
                borderRadius: button.borderRadius,
                height: button.height,
                width: button.width,
              }"
              @click="handleRechargeTypeChange(button.value, item.id, $event)"
            >
              <span
                :class="
                  item.rechargeType === button.value ? '' : 'text-slate-400'
                "
                :style="{
                  color:
                    item.rechargeType === button.value
                      ? button.textActiveColor
                      : button.textInactiveColor,
                }"
              >
                <div class="text-lg font-bold">{{ button.label }}</div>
                <div v-if="button.description" class="">
                  {{ button.description }}
                </div>
              </span>
            </Button>
          </div>

          <!-- 充值配置：显示萝卜描述区域 -->
          <div
            v-if="!isMemberConfig"
            class="config-content-title flex h-28 flex-col items-center justify-center rounded-xl"
          >
            <div
              class="flex w-full flex-col items-center justify-center font-bold text-white"
            >
              <div class="text-lg">
                {{ item.rechargeType === 'goldCarrot' ? '金萝卜' : '胡萝卜' }}
              </div>
              <div>{{ getRechargeAmount(item.rechargeType) }}</div>
            </div>
          </div>

          <!-- 充值配置：选择充值金额标题 -->
          <div v-if="!isMemberConfig" class="my-4 pl-2 font-semibold">
            选择充值金额
          </div>

          <!-- 会员配置：充值选项 -->
          <div
            v-if="isMemberConfig && getRechargeOptionsById(item.id).length > 0"
            class="mt-10 flex flex-wrap"
          >
            <CardGrid
              v-for="(option, rechargeIndex) in getRechargeOptionsById(item.id)"
              :key="rechargeIndex"
              style="width: 50%; padding-bottom: 0; text-align: center"
              :hoverable="false"
            >
              <div class="relative flex h-full w-full flex-col">
                <span
                  v-if="(option as any).showTag && (option as any).tagText"
                  class="corner-tag"
                  :style="{ backgroundColor: (option as any).tagBgColor }"
                >
                  {{ (option as any).tagText }}
                </span>
                <div class="text-lg font-semibold">
                  {{ getDisplayTitle(option as any, item.rechargeType) }}
                </div>
                <div class="my-6 text-3xl font-bold">
                  <span class="text-base font-bold">￥</span>
                  {{ getDisplayPrice(option as any, item.rechargeType) }}
                </div>
                <div
                  class="mb-2 text-lg text-gray-400 line-through"
                  v-if="
                    (option as any).oldPriceFooter && (option as any).oldPrice
                  "
                >
                  ￥{{ (option as any).oldPrice }}
                </div>
                <div
                  class="h-12 rounded-t-md bg-red-800 text-center text-lg font-bold text-white"
                  style="padding-top: 10px"
                  v-if="(option as any).showFooterPrice"
                >
                  次月￥{{ (option as any).oldPrice }}
                </div>
              </div>
            </CardGrid>
          </div>

          <!-- 会员配置：无数据提示 -->
          <div
            v-if="
              isMemberConfig && getRechargeOptionsById(item.id).length === 0
            "
            class="mt-10 flex items-center justify-center py-8 text-gray-400"
          >
            <div class="text-center">
              <div class="text-lg">暂无配置数据</div>
            </div>
          </div>

          <!-- 充值配置：萝卜充值选项 -->
          <div
            v-if="!isMemberConfig && getRechargeOptionsById(item.id).length > 0"
            class="flex flex-wrap"
          >
            <CardGrid
              v-for="(option, rechargeIndex) in getRechargeOptionsById(item.id)"
              :key="rechargeIndex"
              style="width: 50%; text-align: center"
              :hoverable="false"
            >
              <div class="relative flex flex-col">
                <span
                  v-if="(option as any).showTag && (option as any).tagText"
                  class="corner-tag"
                  :style="{ backgroundColor: (option as any).tagBgColor }"
                >
                  {{ (option as any).tagText }}
                </span>
                <div class="text-3xl font-bold text-orange-600">
                  {{
                    item.rechargeType === 'goldCarrot'
                      ? (option as any).goldCarrot
                      : (option as any).carrot
                  }}
                </div>
                <div class="mb-2 text-sm font-bold text-slate-400">
                  ￥{{
                    item.rechargeType === 'goldCarrot'
                      ? (option as any).goldCarrotPrice
                      : (option as any).carrotPrice
                  }}
                </div>
              </div>
            </CardGrid>
          </div>

          <!-- 充值配置：无数据提示 -->
          <div
            v-if="
              !isMemberConfig && getRechargeOptionsById(item.id).length === 0
            "
            class="flex items-center justify-center py-8 text-gray-400"
          >
            <div class="text-center">
              <div class="text-lg">暂无配置数据</div>
            </div>
          </div>
        </Card>
      </Col>
    </Row>

    <!-- 切换模板弹窗 -->
    <Modal />
  </div>
</template>

<style scoped lang="less">
.config-card {
  position: relative;
}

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

.config-content-title {
  background-image: linear-gradient(to right, #fe686a 0%, #fe9660 100%);
}

.corner-tag {
  position: absolute;
  background-color: #ff4d4f;
  top: -22px;
  right: 10px;
  width: 80px;
  height: 20px;
  border-radius: 20px 10px 10px 0px;
  transform: translate(50%, -50%);
  z-index: 10;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  font-weight: bold;
  color: white;
}
</style>
