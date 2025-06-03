<script setup lang="ts">
import { ref } from 'vue';

import { Card, Checkbox, Col, Row } from 'ant-design-vue';

import checkedIcon from '#/assets/images/checked.png';
import Banner from '#/views/components/banner.vue';

defineProps<{
  isMemberConfig: boolean;
}>();

const isDefault = ref<boolean>(false);
// 选中的配置索引数组 - 支持多选
const selectedConfigIndex = ref<number[]>([]);

const configList = [
  {
    carrot: 600,
    price: '6.00',
    title: '安卓胡萝卜',
    value: 100,
  },
  {
    carrot: 600,
    price: '6.00',
    title: '充值金额',
    value: 100,
  },
];

// 点击配置卡片 - 支持多选切换
const handleConfigClick = (index: number) => {
  const currentIndex = selectedConfigIndex.value.indexOf(index);
  if (currentIndex === -1) {
    // 如果未选中，则添加到选中列表
    selectedConfigIndex.value.push(index);
  } else {
    // 如果已选中，则取消选中
    selectedConfigIndex.value.splice(currentIndex, 1);
  }
};
</script>

<template>
  <div class="p-2">
    <Card>
      <Banner :style="{ margin: '0' }" is-circle title="安卓胡萝卜" />
      <Row :gutter="20">
        <Col :span="4" v-for="(item, index) in configList" :key="index">
          <div
            class="relative flex cursor-pointer items-center justify-evenly rounded border py-6"
            :class="{ 'selected-card': selectedConfigIndex.includes(index) }"
            @click="handleConfigClick(index)"
          >
            <div
              v-if="selectedConfigIndex.includes(index)"
              class="checked-icon"
            >
              <img :src="checkedIcon" alt="已选中" />
            </div>
            <div class="flex flex-col items-center">
              <div>
                充<span class="text-2xl font-bold"> {{ item.price }} </span>元
              </div>
              <div class="mt-2">{{ item.carrot }}胡萝卜</div>
            </div>
            <Checkbox v-model:checked="isDefault">默认充值档</Checkbox>
          </div>
        </Col>
      </Row>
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
