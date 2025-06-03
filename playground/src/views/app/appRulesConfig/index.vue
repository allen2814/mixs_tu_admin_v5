<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { useRouter } from 'vue-router';

import { PlusOutlined } from '@ant-design/icons-vue';
import { Button, Card } from 'ant-design-vue';

import { getAppRulesTemplateListApi } from '#/api';

import ConfigCard from './component/configCard.vue';

interface MemberRechargeOption {
  oldPrice: string;
  oldPriceFooter?: boolean;
  price: string;
  showFooterPrice?: boolean;
  showTag: boolean;
  tagBgColor: string;
  tagText: string;
  title: string;
}

interface CarrotRechargeOption {
  carrot: number;
  goldCarrot: number;
  price: string;
  showTag: boolean;
  tagBgColor: string;
  tagText: string;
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

const router = useRouter();

const tabList = [
  { key: '1', tab: '充值配置' },
  { key: '2', tab: '会员配置' },
];

const activeKey = ref('1');
const hasConfigData = ref(false);

// 会员配置数据
const memberConfigList = ref<MemberConfigItem[]>([
  {
    content: 'card content',
    rechargeOptions: [
      {
        oldPrice: '24.00',
        price: '28.00',
        showFooterPrice: true,
        showTag: false,
        tagBgColor: '#ff936f',
        tagText: '',
        title: '连续包月',
      },
      {
        oldPrice: '54.00',
        oldPriceFooter: true,
        price: '58.00',
        showTag: false,
        tagBgColor: '#ff936f',
        tagText: '',
        title: '1个月',
      },
      {
        oldPrice: '',
        oldPriceFooter: true,
        price: '98.00',
        showTag: false,
        tagBgColor: '#ff936f',
        tagText: '',
        title: '一年',
      },
      {
        oldPrice: '125.00',
        oldPriceFooter: true,
        price: '128.00',
        showTag: false,
        tagBgColor: '#ff936f',
        tagText: '',
        title: '3个月',
      },
    ],
    rechargeType: 'albumVip',
    title: '默认配置',
  },
  {
    content: 'card content',
    rechargeOptions: [
      {
        oldPrice: '24.00',
        price: '28.00',
        showFooterPrice: true,
        showTag: false,
        tagBgColor: '#ff936f',
        tagText: '',
        title: '连续包月',
      },
      {
        oldPrice: '54.00',
        oldPriceFooter: true,
        price: '58.00',
        showTag: false,
        tagBgColor: '#ff936f',
        tagText: '',
        title: '1个月',
      },
      {
        oldPrice: '',
        oldPriceFooter: true,
        price: '98.00',
        showTag: false,
        tagBgColor: '#ff936f',
        tagText: '',
        title: '一年',
      },
      {
        oldPrice: '125.00',
        oldPriceFooter: true,
        price: '128.00',
        showTag: false,
        tagBgColor: '#ff936f',
        tagText: '',
        title: '3个月',
      },
    ],
    rechargeType: 'albumVip',
    title: '自定义配置1',
  },
  {
    content: 'card content',
    rechargeOptions: [
      {
        oldPrice: '24.00',
        price: '28.00',
        showFooterPrice: true,
        showTag: false,
        tagBgColor: '#ff936f',
        tagText: '',
        title: '连续包月',
      },
      {
        oldPrice: '54.00',
        oldPriceFooter: true,
        price: '58.00',
        showTag: false,
        tagBgColor: '#ff936f',
        tagText: '',
        title: '1个月',
      },
      {
        oldPrice: '',
        oldPriceFooter: true,
        price: '98.00',
        showTag: false,
        tagBgColor: '#ff936f',
        tagText: '',
        title: '一年',
      },
      {
        oldPrice: '125.00',
        oldPriceFooter: true,
        price: '128.00',
        showTag: false,
        tagBgColor: '#ff936f',
        tagText: '',
        title: '3个月',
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
        carrot: 280,
        goldCarrot: 240,
        price: '28.00',
        showTag: true,
        tagBgColor: '#ff936f',
        tagText: '',
      },
      {
        carrot: 580,
        goldCarrot: 480,
        price: '58.00',
        showTag: true,
        tagBgColor: '#ff936f',
        tagText: '',
      },
      {
        carrot: 980,
        goldCarrot: 800,
        price: '98.00',
        showTag: false,
        tagBgColor: '#ff936f',
        tagText: '',
      },
      {
        carrot: 1280,
        goldCarrot: 1000,
        price: '128.00',
        showTag: false,
        tagBgColor: '#ff936f',
        tagText: '',
      },
      {
        carrot: 1980,
        goldCarrot: 1600,
        price: '198.00',
        showTag: false,
        tagBgColor: '#ff936f',
        tagText: '',
      },
      {
        carrot: 3280,
        goldCarrot: 2800,
        price: '328.00',
        showTag: false,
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
        carrot: 280,
        goldCarrot: 240,
        price: '28.00',
        showTag: true,
        tagBgColor: '#ff936f',
        tagText: '',
      },
      {
        carrot: 580,
        goldCarrot: 480,
        price: '58.00',
        showTag: true,
        tagBgColor: '#ff936f',
        tagText: '',
      },
      {
        carrot: 980,
        goldCarrot: 800,
        price: '98.00',
        showTag: false,
        tagBgColor: '#ff936f',
        tagText: '',
      },
      {
        carrot: 1280,
        goldCarrot: 1000,
        price: '128.00',
        showTag: false,
        tagBgColor: '#ff936f',
        tagText: '',
      },
      {
        carrot: 1980,
        goldCarrot: 1600,
        price: '198.00',
        showTag: false,
        tagBgColor: '#ff936f',
        tagText: '',
      },
      {
        carrot: 3280,
        goldCarrot: 2800,
        price: '328.00',
        showTag: false,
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
        carrot: 280,
        goldCarrot: 240,
        price: '28.00',
        showTag: true,
        tagBgColor: '#ff936f',
        tagText: '',
      },
      {
        carrot: 580,
        goldCarrot: 480,
        price: '58.00',
        showTag: true,
        tagBgColor: '#ff936f',
        tagText: '',
      },
      {
        carrot: 980,
        goldCarrot: 800,
        price: '98.00',
        showTag: false,
        tagBgColor: '#ff936f',
        tagText: '',
      },
      {
        carrot: 1280,
        goldCarrot: 1000,
        price: '128.00',
        showTag: false,
        tagBgColor: '#ff936f',
        tagText: '',
      },
      {
        carrot: 1980,
        goldCarrot: 1600,
        price: '198.00',
        showTag: false,
        tagBgColor: '#ff936f',
        tagText: '',
      },
      {
        carrot: 3280,
        goldCarrot: 2800,
        price: '328.00',
        showTag: false,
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

const fetchInit = async () => {
  const res = await getAppRulesTemplateListApi({});

  // 根据返回的数组长度判断是否有配置数据
  hasConfigData.value = res && Array.isArray(res) && res.length > 0;

  // 如果有数据，可以根据实际返回的数据更新配置列表
  // if (hasConfigData.value) {
  //   memberConfigList.value = res.filter(item => item.children_type === 2);
  //   rechargeConfigList.value = res.filter(item => item.children_type === 1);
  // }
};

// 点击添加按钮跳转到配置详情页
const handleAddConfig = () => {
  router.push({
    name: 'AppRulesDetail',
    query: {},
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
        v-if="!hasConfigData"
        :active-key="activeKey"
        :member-config-list="memberConfigList"
        :recharge-config-list="rechargeConfigList"
        :member-switch-buttons="memberSwitchButtons"
        :recharge-switch-buttons="rechargeSwitchButtons"
        @update-member-config="handleUpdateMemberConfig"
        @update-recharge-config="handleUpdateRechargeConfig"
      />

      <!-- 无配置数据时显示添加按钮 -->
      <div v-else class="flex flex-col items-center justify-center py-20">
        <Button
          type="dashed"
          size="large"
          class="flex h-60 w-60 flex-col items-center justify-center text-gray-400 hover:border-blue-500 hover:text-blue-500"
          @click="handleAddConfig"
        >
          <PlusOutlined class="mb-2 text-4xl" />
          <span class="text-lg">添加配置</span>
        </Button>
        <p class="mt-4 text-base text-gray-500">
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
