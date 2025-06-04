<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';

import { PlusOutlined } from '@ant-design/icons-vue';
import { Button, Card } from 'ant-design-vue';

import { getAppRulesTemplateListApi } from '#/api';

import ConfigCard from './component/configCard.vue';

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
    rechargeOptions: [
      {
        albumVipPrice: '24.00',
        albumVipTitle: '连续包月',
        novelVipPrice: '28.00',
        novelVipTitle: '1个月',
        oldPrice: '24.00',
        oldPriceFooter: true,
        price: '28.00',
        showFooterPrice: true,
        showTag: false,
        svipPrice: '28.00',
        svipTitle: 'SVIP',
        tagBgColor: '#ff936f',
        tagText: '',
        title: '连续包月',
      },
    ],
    rechargeType: 'albumVip',
    title: '默认配置',
  },
  {
    content: 'card content',
    rechargeOptions: [
      {
        albumVipPrice: '24.00',
        albumVipTitle: '连续包月',
        novelVipPrice: '28.00',
        novelVipTitle: '1个月',
        oldPrice: '24.00',
        oldPriceFooter: true,
        price: '28.00',
        showFooterPrice: true,
        showTag: false,
        svipPrice: '28.00',
        svipTitle: 'SVIP',
        tagBgColor: '#ff936f',
        tagText: '',
        title: '连续包月',
      },
    ],
    rechargeType: 'albumVip',
    title: '自定义配置1',
  },
  {
    content: 'card content',
    rechargeOptions: [
      {
        albumVipPrice: '24.00',
        albumVipTitle: '连续包月',
        novelVipPrice: '28.00',
        novelVipTitle: '1个月',
        oldPrice: '24.00',
        oldPriceFooter: true,
        price: '28.00',
        showFooterPrice: true,
        showTag: false,
        svipPrice: '28.00',
        svipTitle: 'SVIP',
        tagBgColor: '#ff936f',
        tagText: '',
        title: '连续包月',
      },
    ],
    rechargeType: 'albumVip',
    title: '自定义配置2',
  },
]);

// 充值配置数据
const rechargeConfigList = ref<RechargeConfigItem[]>([
  {
    content: 'card content',
    rechargeOptions: [
      {
        carrot: 0,
        carrotPrice: '0.00',
        goldCarrot: 0,
        goldCarrotPrice: '0.00',
        price: '0.00',
        showTag: true,
        tagBgColor: '#ff936f',
        tagText: '',
      },
    ],
    rechargeType: 'goldCarrot',
    title: '默认配置',
  },
  {
    content: 'card content',
    rechargeOptions: [
      {
        carrot: 0,
        carrotPrice: '0.00',
        goldCarrot: 0,
        goldCarrotPrice: '0.00',
        price: '0.00',
        showTag: true,
        tagBgColor: '#ff936f',
        tagText: '',
      },
    ],
    rechargeType: 'goldCarrot',
    title: '自定义配置1',
  },
  {
    content: 'card content',
    rechargeOptions: [
      {
        carrot: 0,
        carrotPrice: '0.00',
        goldCarrot: 0,
        goldCarrotPrice: '0.00',
        price: '0.00',
        showTag: true,
        tagBgColor: '#ff936f',
        tagText: '',
      },
    ],
    rechargeType: 'goldCarrot',
    title: '自定义配置2',
  },
]);

const handleTabChange = (key: string) => {
  activeKey.value = key;
};

const fetchInit = async () => {
  const res = await getAppRulesTemplateListApi({});

  // 根据返回的数组长度判断是否有配置数据
  hasConfigData.value =
    res.items && Array.isArray(res.items) && res.items.length > 0;

  // 如果有数据，根据recharge_type过滤数据
  if (hasConfigData.value) {
    // recharge_type为2的是会员配置，需要处理rule_module数据
    const memberItems = res.items.filter(
      (item: any) => item.recharge_type === 2,
    );

    // 处理会员配置数据
    memberConfigList.value = memberItems.map((item: any) => {
      const ruleModule = item.rule_module || {};
      const albumVipRule = ruleModule.album_vip_rule || []; // VIP 广播剧数据
      const novelVipRule = ruleModule.novel_vip_rule || []; // VIP 小说数据
      const svipRule = ruleModule.svip_rule || []; // SVIP数据

      // 合并三个数组的数据，创建rechargeOptions
      const maxLength = Math.max(
        albumVipRule.length,
        novelVipRule.length,
        svipRule.length,
      );
      const rechargeOptions = [];

      for (let i = 0; i < maxLength; i++) {
        const albumItem = albumVipRule[i] || {};
        const novelItem = novelVipRule[i] || {};
        const svipItem = svipRule[i] || {};

        rechargeOptions.push({
          // 存储不同VIP类型的价格，用于切换时显示
          albumVipPrice: albumItem.money || '0.00',
          // 存储不同VIP类型的标题，用于切换时显示
          albumVipTitle: albumItem.title || '会员套餐',
          novelVipPrice: novelItem.money || '0.00',
          novelVipTitle: novelItem.title || '会员套餐',
          oldPrice: '', // 可根据需要从API数据中获取
          oldPriceFooter: false,
          price: albumItem.money || novelItem.money || svipItem.money || '0.00',
          showFooterPrice: false,
          showTag: false,
          svipPrice: svipItem.money || '0.00',
          svipTitle: svipItem.title || '会员套餐',
          tagBgColor: '#ff936f',
          tagText: '',
          title:
            albumItem.title || novelItem.title || svipItem.title || '会员套餐',
        });
      }
      return {
        content: item.content || 'card content',
        rechargeOptions,
        rechargeType: 'albumVip', // 默认显示VIP 广播剧
        title: item.title || item.name || '模板',
      };
    });

    // recharge_type为1的是充值配置，需要处理rule_module数据
    const rechargeItems = res.items.filter(
      (item: any) => item.recharge_type === 1,
    );

    // 处理充值配置数据
    rechargeConfigList.value = rechargeItems.map((item: any) => {
      const ruleModule = item.rule_module || {};
      const egoldRule = ruleModule.egold_rule || []; // 胡萝卜数据
      const goldenTurnipRule = ruleModule.golden_turnip_rule || []; // 金萝卜数据

      // 合并两个数组的数据，创建rechargeOptions
      const maxLength = Math.max(egoldRule.length, goldenTurnipRule.length);
      const rechargeOptions = [];

      for (let i = 0; i < maxLength; i++) {
        const egoldItem = egoldRule[i] || {};
        const goldenItem = goldenTurnipRule[i] || {};
        rechargeOptions.push({
          carrot: egoldItem.original_price || 0,
          carrotPrice: egoldItem.money || '0.00',
          goldCarrot: goldenItem.original_price || 0,
          goldCarrotPrice: goldenItem.money || '0.00',
          price: goldenItem.money || egoldItem.money || '0.00',
          showTag: false,
          tagBgColor: '#ff936f',
          tagText: '',
        });
      }

      return {
        content: item.content || 'card content',
        rechargeOptions,
        rechargeType: 'goldCarrot',
        title: item.title || item.name || '模板',
      };
    });
  }
};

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
</script>

<template>
  <div class="p-2">
    <Card
      :tab-list="tabList"
      :active-tab-key="activeKey"
      @tab-change="handleTabChange"
    >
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
      />

      <!-- 配置少于3个时显示添加按钮 -->
      <div
        v-if="
          !hasConfigData ||
          (activeKey === '1' && rechargeConfigList.length < 3) ||
          (activeKey === '2' && memberConfigList.length < 3)
        "
        class="flex flex-col items-center justify-center"
        :class="hasConfigData ? 'mt-4' : 'py-20'"
      >
        <Button
          type="dashed"
          size="large"
          class="flex flex-col items-center justify-center text-gray-400 hover:border-blue-500 hover:text-blue-500"
          :class="hasConfigData ? 'h-40 w-40' : 'h-60 w-60'"
          @click="handleAddConfig"
        >
          <PlusOutlined
            class="mb-2"
            :class="hasConfigData ? 'text-2xl' : 'text-4xl'"
          />
          <span :class="hasConfigData ? 'text-base' : 'text-lg'">添加配置</span>
        </Button>
        <p v-if="!hasConfigData" class="mt-4 text-base text-gray-500">
          {{
            activeKey === '1'
              ? '暂无充值配置，点击添加'
              : '暂无会员配置，点击添加'
          }}
        </p>
      </div>
    </Card>
  </div>
</template>
