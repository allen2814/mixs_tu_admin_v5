<script setup lang="ts">
import { computed, onMounted, ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';

import { PlusOutlined } from '@ant-design/icons-vue';
import { Button, Card } from 'ant-design-vue';

import { getAppRulesTemplateListApi } from '#/api';

import ConfigCard from './component/configCard.vue';

interface MemberRechargeOption {
  album_vip?: number[];
  albumVipPrice: string; // VIP 广播剧价格
  albumVipTitle: string; // VIP 广播剧标题
  novel_vip?: number[];
  novelVipPrice: string; // VIP 小说价格
  novelVipTitle: string; // VIP 小说标题
  oldPrice: string;
  oldPriceFooter?: boolean;
  price: string;
  showFooterPrice?: boolean;
  showTag: boolean;
  svip?: number[];
  svipPrice: string; // SVIP价格
  svipTitle: string; // SVIP标题
  tagBgColor: string;
  tagText: string;
  title: string;
}

interface CarrotRechargeOption {
  carrot: number;
  carrotPrice: string;
  egold?: number[];
  goldCarrot: number;
  goldCarrotPrice: string;
  golden_turnip?: number[];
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

interface MemberConfigItem extends BaseConfigItem {
  rechargeOptions: MemberRechargeOption[];
  rechargeType: 'albumVip' | 'storyVip' | 'svip';
}

interface RechargeConfigItem extends BaseConfigItem {
  rechargeOptions: CarrotRechargeOption[];
  rechargeType: 'carrot' | 'goldCarrot';
}

// 常量定义
const RECHARGE_TYPE = {
  MEMBER: 2,
  RECHARGE: 1,
} as const;

const DEFAULT_CONFIGS = {
  MEMBER_CUSTOM_1: 'member_custom_1',
  MEMBER_CUSTOM_2: 'member_custom_2',
  MEMBER_DEFAULT: 'member_default_1',
  RECHARGE_CUSTOM_1: 'recharge_custom_1',
  RECHARGE_CUSTOM_2: 'recharge_custom_2',
  RECHARGE_DEFAULT: 'recharge_default_1',
} as const;

const router = useRouter();
const route = useRoute();

const tabList = [
  { key: '1', tab: '充值配置' },
  { key: '2', tab: '会员配置' },
];

const activeKey = ref((route.query?.activeKey as string) || '1');
const hasConfigData = ref(false);

// 会员配置Tab切换按钮
const memberSwitchButtons: ButtonConfig[] = [
  {
    activeColor: '#ffffff',
    borderRadius: '10px 0 0 10px',
    description: '听广播剧',
    height: '80px',
    inactiveColor: '#d9d9d9',
    label: 'VIP 广播剧',
    textActiveColor: '#c68d2d',
    textInactiveColor: '#9ca3af',
    value: 'albumVip',
    width: '100%',
  },
  {
    activeColor: '#ffffff',
    borderRadius: '0',
    description: '看小说',
    height: '80px',
    inactiveColor: '#d9d9d9',
    label: 'VIP 小说',
    textActiveColor: '#c68d2d',
    textInactiveColor: '#9ca3af',
    value: 'storyVip',
    width: '100%',
  },
  {
    activeColor: '#ffffff',
    borderRadius: '0 10px 10px 0',
    description: '广播剧+小说+周边',
    height: '80px',
    inactiveColor: '#d9d9d9',
    label: 'SVIP',
    textActiveColor: '#c68d2d',
    textInactiveColor: '#9ca3af',
    value: 'svip',
    width: '100%',
  },
];

// 充值配置Tab切换按钮
const rechargeSwitchButtons: ButtonConfig[] = [
  {
    activeColor: '#ffede2',
    borderRadius: '10px 0 0 10px',
    height: '50px',
    inactiveColor: '#ffede2',
    label: '金萝卜',
    textActiveColor: '#ff5730',
    textInactiveColor: '#9ca3af',
    value: 'goldCarrot',
    width: '100%',
  },
  {
    activeColor: '#ffede2',
    borderRadius: '0 10px 10px 0',
    height: '50px',
    inactiveColor: '#ffede2',
    label: '胡萝卜',
    textActiveColor: '#ff5730',
    textInactiveColor: '#9ca3af',
    value: 'carrot',
    width: '100%',
  },
];

// 会员配置数据
const memberConfigList = ref<MemberConfigItem[]>([
  {
    content: 'card content',
    id: DEFAULT_CONFIGS.MEMBER_DEFAULT,
    rechargeOptions: createDefaultMemberOptions(),
    rechargeType: 'albumVip',
    title: '默认配置',
  },
  {
    content: 'card content',
    id: DEFAULT_CONFIGS.MEMBER_CUSTOM_1,
    rechargeOptions: createDefaultMemberOptions(),
    rechargeType: 'albumVip',
    title: '自定义配置1',
  },
  {
    content: 'card content',
    id: DEFAULT_CONFIGS.MEMBER_CUSTOM_2,
    rechargeOptions: createDefaultMemberOptions(),
    rechargeType: 'albumVip',
    title: '自定义配置2',
  },
]);

// 充值配置数据
const rechargeConfigList = ref<RechargeConfigItem[]>([
  {
    content: 'card content',
    id: DEFAULT_CONFIGS.RECHARGE_DEFAULT,
    rechargeOptions: createDefaultRechargeOptions(),
    rechargeType: 'goldCarrot',
    title: '默认配置',
  },
  {
    content: 'card content',
    id: DEFAULT_CONFIGS.RECHARGE_CUSTOM_1,
    rechargeOptions: createDefaultRechargeOptions(),
    rechargeType: 'goldCarrot',
    title: '自定义配置1',
  },
  {
    content: 'card content',
    id: DEFAULT_CONFIGS.RECHARGE_CUSTOM_2,
    rechargeOptions: createDefaultRechargeOptions(),
    rechargeType: 'goldCarrot',
    title: '自定义配置2',
  },
]);

// 创建默认会员选项的工厂函数
function createDefaultMemberOptions(): MemberRechargeOption[] {
  return [
    {
      album_vip: [],
      albumVipPrice: '24.00',
      albumVipTitle: '连续包月',
      novel_vip: [],
      novelVipPrice: '28.00',
      novelVipTitle: '1个月',
      oldPrice: '24.00',
      oldPriceFooter: true,
      price: '28.00',
      showFooterPrice: true,
      showTag: false,
      svip: [],
      svipPrice: '28.00',
      svipTitle: 'SVIP',
      tagBgColor: '#ff936f',
      tagText: '',
      title: '连续包月',
    },
  ];
}

// 创建默认充值选项的工厂函数
function createDefaultRechargeOptions(): CarrotRechargeOption[] {
  return [
    {
      carrot: 0,
      carrotPrice: '0.00',
      egold: [],
      goldCarrot: 0,
      goldCarrotPrice: '0.00',
      golden_turnip: [],
      price: '0.00',
      showTag: true,
      tagBgColor: '#ff936f',
      tagText: '',
    },
  ];
}

const handleTabChange = (key: string) => {
  activeKey.value = key;
};

const fetchInit = async () => {
  try {
    const response = await getAppRulesTemplateListApi({});

    // 安全获取数据，确保结构正确
    const items = Array.isArray(response?.items) ? response.items : [];

    // 根据返回的数组长度判断是否有配置数据
    hasConfigData.value = items.length > 0;

    if (hasConfigData.value) {
      // 按类型分离数据，添加类型检查
      const memberItems = items.filter(
        (item: any) =>
          item &&
          typeof item === 'object' &&
          item.recharge_type === RECHARGE_TYPE.MEMBER,
      );
      const rechargeItems = items.filter(
        (item: any) =>
          item &&
          typeof item === 'object' &&
          item.recharge_type === RECHARGE_TYPE.RECHARGE,
      );

      // 处理配置数据，添加错误处理
      try {
        memberConfigList.value = processMemberConfigData(memberItems);
      } catch (error) {
        console.error('处理会员配置数据失败:', error);
        memberConfigList.value = [];
      }

      try {
        rechargeConfigList.value = processRechargeConfigData(rechargeItems);
      } catch (error) {
        console.error('处理充值配置数据失败:', error);
        rechargeConfigList.value = [];
      }
    }
  } catch (error) {
    console.error('获取配置数据失败:', error);
    hasConfigData.value = false;
    // 重置为默认配置
    memberConfigList.value = createDefaultMemberConfigList();
    rechargeConfigList.value = createDefaultRechargeConfigList();
  }
};

// 处理会员配置数据 - 添加防报错
const processMemberConfigData = (items: any[]): MemberConfigItem[] => {
  if (!Array.isArray(items)) {
    console.warn('会员配置数据不是数组格式');
    return [];
  }

  return items
    .map((item) => {
      try {
        // 安全获取和验证数据
        const safeItem = item || {};
        const ruleModule = safeItem.rule_module || {};
        const rechargeOptions = createMemberRechargeOptions(ruleModule);

        return {
          content: String(safeItem.content || 'card content'),
          id:
            safeItem.id ||
            `member_${Date.now()}_${Math.random().toString(36).slice(2, 11)}`,
          is_default: Number(safeItem.is_default) || 0,
          rechargeOptions,
          rechargeType: 'albumVip' as const,
          status: Number(safeItem.status) || 0,
          title: String(safeItem.title || safeItem.name || '模板'),
        };
      } catch (error) {
        console.error('处理单个会员配置项失败:', error, item);
        // 返回默认配置项
        return {
          content: 'card content',
          id: `member_error_${Date.now()}`,
          is_default: 0,
          rechargeOptions: createDefaultMemberOptions(),
          rechargeType: 'albumVip' as const,
          status: 0,
          title: '配置错误',
        };
      }
    })
    .filter(Boolean); // 过滤掉可能的null/undefined项
};

// 处理充值配置数据 - 添加防报错
const processRechargeConfigData = (items: any[]): RechargeConfigItem[] => {
  if (!Array.isArray(items)) {
    console.warn('充值配置数据不是数组格式');
    return [];
  }

  return items
    .map((item) => {
      try {
        // 安全获取和验证数据
        const safeItem = item || {};
        const ruleModule = safeItem.rule_module || {};
        const rechargeOptions = createRechargeOptions(ruleModule);

        return {
          content: String(safeItem.content || 'card content'),
          id:
            safeItem.id ||
            `recharge_${Date.now()}_${Math.random().toString(36).slice(2, 11)}`,
          is_default: Number(safeItem.is_default) || 0,
          rechargeOptions,
          rechargeType: 'goldCarrot' as const,
          status: Number(safeItem.status) || 0,
          title: String(safeItem.title || safeItem.name || '模板'),
        };
      } catch (error) {
        console.error('处理单个充值配置项失败:', error, item);
        // 返回默认配置项
        return {
          content: 'card content',
          id: `recharge_error_${Date.now()}`,
          is_default: 0,
          rechargeOptions: createDefaultRechargeOptions(),
          rechargeType: 'goldCarrot' as const,
          status: 0,
          title: '配置错误',
        };
      }
    })
    .filter(Boolean); // 过滤掉可能的null/undefined项
};

// 创建会员充值选项 - 添加防报错
const createMemberRechargeOptions = (
  ruleModule: any,
): MemberRechargeOption[] => {
  try {
    // 安全获取数据，提供默认值
    const safeRuleModule = ruleModule || {};
    const albumVipRule = Array.isArray(safeRuleModule.album_vip_rule)
      ? safeRuleModule.album_vip_rule
      : [];
    const novelVipRule = Array.isArray(safeRuleModule.novel_vip_rule)
      ? safeRuleModule.novel_vip_rule
      : [];
    const svipRule = Array.isArray(safeRuleModule.svip_rule)
      ? safeRuleModule.svip_rule
      : [];

    const validOptions: MemberRechargeOption[] = [];

    // 格式化价格函数 - 除以100
    const formatPrice = (price: any): string => {
      const numPrice = Number(price);
      if (Number.isNaN(numPrice) || numPrice === 0) return '';
      return (numPrice / 100).toFixed(2);
    };

    // 处理 VIP 广播剧规则
    albumVipRule.forEach((albumItem: any) => {
      if (albumItem && (albumItem.money || albumItem.title)) {
        validOptions.push({
          album_vip: safeRuleModule.album_vip,
          albumVipPrice: formatPrice(albumItem.money),
          albumVipTitle: String(albumItem.title || ''),
          novelVipPrice: '', // 其他类型留空
          novelVipTitle: '',
          oldPrice: formatPrice(albumItem.original_price),
          oldPriceFooter: false,
          price: formatPrice(albumItem.money),
          showFooterPrice: false,
          showTag: false,
          svipPrice: '', // 其他类型留空
          svipTitle: '',
          tagBgColor: '#ff936f',
          tagText: '',
          title: String(albumItem.title || ''),
        });
      }
    });

    // 处理 VIP 小说规则
    novelVipRule.forEach((novelItem: any) => {
      if (novelItem && (novelItem.money || novelItem.title)) {
        validOptions.push({
          albumVipPrice: '', // 其他类型留空
          albumVipTitle: '',
          novel_vip: safeRuleModule.novel_vip,
          novelVipPrice: formatPrice(novelItem.money),
          novelVipTitle: String(novelItem.title || ''),
          oldPrice: formatPrice(novelItem.original_price),
          oldPriceFooter: false,
          price: formatPrice(novelItem.money),
          showFooterPrice: false,
          showTag: false,
          svipPrice: '', // 其他类型留空
          svipTitle: '',
          tagBgColor: '#ff936f',
          tagText: '',
          title: String(novelItem.title || ''),
        });
      }
    });

    // 处理 SVIP 规则
    svipRule.forEach((svipItem: any) => {
      if (svipItem && (svipItem.money || svipItem.title)) {
        validOptions.push({
          albumVipPrice: '', // 其他类型留空
          albumVipTitle: '',
          novelVipPrice: '', // 其他类型留空
          novelVipTitle: '',
          oldPrice: formatPrice(svipItem.original_price),
          oldPriceFooter: false,
          price: formatPrice(svipItem.money),
          showFooterPrice: false,
          showTag: false,
          svip: safeRuleModule.svip,
          svipPrice: formatPrice(svipItem.money),
          svipTitle: String(svipItem.title || ''),
          tagBgColor: '#ff936f',
          tagText: '',
          title: String(svipItem.title || ''),
        });
      }
    });

    return validOptions;
  } catch (error) {
    console.error('创建会员充值选项失败:', error);
    return []; // 出错时返回空数组而不是默认选项
  }
};

// 创建充值选项 - 添加防报错
const createRechargeOptions = (ruleModule: any): CarrotRechargeOption[] => {
  try {
    // 安全获取数据，提供默认值
    const safeRuleModule = ruleModule || {};
    const egoldRule = Array.isArray(safeRuleModule.egold_rule)
      ? safeRuleModule.egold_rule
      : [];
    const goldenTurnipRule = Array.isArray(safeRuleModule.golden_turnip_rule)
      ? safeRuleModule.golden_turnip_rule
      : [];

    const maxLength = Math.max(egoldRule.length, goldenTurnipRule.length);

    // 如果所有数组都为空，返回空数组而不是默认选项
    if (maxLength === 0) {
      return [];
    }

    const validOptions: CarrotRechargeOption[] = [];

    for (let i = 0; i < maxLength; i++) {
      try {
        const egoldItem = egoldRule[i] || {};
        const goldenItem = goldenTurnipRule[i] || {};
        // 检查是否有任何有效数据
        const hasEgoldData = egoldItem.money || egoldItem.original_price;
        const hasGoldenData = goldenItem.money || goldenItem.original_price;

        // 只有当至少有一个类型有数据时才创建选项
        if (hasEgoldData || hasGoldenData) {
          // 格式化价格函数 - 除以100
          const formatPrice = (price: any): string => {
            const numPrice = Number(price);
            if (Number.isNaN(numPrice) || numPrice === 0) return '0.00';
            return (numPrice / 100).toFixed(2);
          };

          const option: CarrotRechargeOption = {
            carrot: Number(egoldItem.original_price) || 0,
            carrotPrice: formatPrice(egoldItem.money),
            egold: safeRuleModule.egold,
            goldCarrot: Number(goldenItem.original_price) || 0,
            goldCarrotPrice: formatPrice(goldenItem.money),
            golden_turnip: safeRuleModule.golden_turnip,
            price: formatPrice(goldenItem.money || egoldItem.money),
            showTag: false,
            tagBgColor: '#ff936f',
            tagText: '',
          };

          // 只有当有实际数据时才添加
          if (
            option.carrot > 0 ||
            option.goldCarrot > 0 ||
            Number.parseFloat(option.carrotPrice) > 0 ||
            Number.parseFloat(option.goldCarrotPrice) > 0
          ) {
            validOptions.push(option);
          }
        }
      } catch (itemError) {
        console.error('处理充值选项项失败:', itemError);
        // 发生错误时不添加任何项目，继续处理下一个
        continue;
      }
    }

    return validOptions;
  } catch (error) {
    console.error('创建充值选项失败:', error);
    return []; // 出错时返回空数组而不是默认选项
  }
};

// 计算当前tab的配置数量
const currentConfigCount = computed(() => {
  if (activeKey.value === '2') {
    return memberConfigList.value.length;
  }
  return rechargeConfigList.value.length;
});

// 是否显示添加按钮（配置数量小于3个时显示）
const shouldShowAddButton = computed(() => {
  return currentConfigCount.value < 3;
});

// 点击添加按钮跳转到配置详情页
const handleAddConfig = () => {
  router.push({
    name: 'AppRulesDetail',
    query: {
      activeKey: activeKey.value,
    },
  });
};

onMounted(() => {
  fetchInit();
});

// 处理会员配置更新
const handleUpdateMemberConfig = (index: number, config: MemberConfigItem) => {
  memberConfigList.value[index] = config;
};

// 处理充值配置更新
const handleUpdateRechargeConfig = (
  index: number,
  config: RechargeConfigItem,
) => {
  rechargeConfigList.value[index] = config;
};

// 创建默认会员配置列表
function createDefaultMemberConfigList(): MemberConfigItem[] {
  return [
    {
      content: 'card content',
      id: DEFAULT_CONFIGS.MEMBER_DEFAULT,
      rechargeOptions: createDefaultMemberOptions(),
      rechargeType: 'albumVip',
      title: '默认配置',
    },
    {
      content: 'card content',
      id: DEFAULT_CONFIGS.MEMBER_CUSTOM_1,
      rechargeOptions: createDefaultMemberOptions(),
      rechargeType: 'albumVip',
      title: '自定义配置1',
    },
    {
      content: 'card content',
      id: DEFAULT_CONFIGS.MEMBER_CUSTOM_2,
      rechargeOptions: createDefaultMemberOptions(),
      rechargeType: 'albumVip',
      title: '自定义配置2',
    },
  ];
}

// 创建默认充值配置列表
function createDefaultRechargeConfigList(): RechargeConfigItem[] {
  return [
    {
      content: 'card content',
      id: DEFAULT_CONFIGS.RECHARGE_DEFAULT,
      rechargeOptions: createDefaultRechargeOptions(),
      rechargeType: 'goldCarrot',
      title: '默认配置',
    },
    {
      content: 'card content',
      id: DEFAULT_CONFIGS.RECHARGE_CUSTOM_1,
      rechargeOptions: createDefaultRechargeOptions(),
      rechargeType: 'goldCarrot',
      title: '自定义配置1',
    },
    {
      content: 'card content',
      id: DEFAULT_CONFIGS.RECHARGE_CUSTOM_2,
      rechargeOptions: createDefaultRechargeOptions(),
      rechargeType: 'goldCarrot',
      title: '自定义配置2',
    },
  ];
}
</script>

<template>
  <div class="p-2">
    <Card
      :tab-list="tabList"
      :active-tab-key="activeKey"
      @tab-change="handleTabChange"
    >
      <template #actions>
        <Button
          v-if="shouldShowAddButton"
          type="primary"
          @click="handleAddConfig"
        >
          <PlusOutlined />
          添加配置
        </Button>
      </template>

      <!-- 有配置数据时显示ConfigCard -->
      <ConfigCard
        v-if="hasConfigData"
        :active-key="activeKey"
        :member-config-list="memberConfigList"
        :recharge-config-list="rechargeConfigList"
        :member-switch-buttons="memberSwitchButtons"
        :recharge-switch-buttons="rechargeSwitchButtons"
        @update-member-config="handleUpdateMemberConfig"
        @update-recharge-config="handleUpdateRechargeConfig"
        :reload="fetchInit"
      />

      <!-- 无配置数据时显示提示 -->
      <div
        v-else
        class="flex flex-col items-center justify-center py-20 text-center"
      >
        <div class="mb-4 text-4xl text-gray-300">
          <PlusOutlined />
        </div>
        <p class="text-lg text-gray-500">
          {{
            activeKey === '1'
              ? '暂无充值配置，点击右上角添加'
              : '暂无会员配置，点击右上角添加'
          }}
        </p>
      </div>
    </Card>
  </div>
</template>
