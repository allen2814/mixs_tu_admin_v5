<script setup lang="ts">
import type { Banner } from '../../component/Banner/typing';

import { QuestionCircleOutlined } from '@ant-design/icons-vue';
import { Tooltip } from 'ant-design-vue';

const { isCircle = false, style = {}, title, tooltip } = defineProps<Banner>();
</script>

<template>
  <div class="flex items-center justify-between">
    <div
      :class="[isCircle ? 'circle' : 'rectangle']"
      :style="style"
      class="content flex items-center text-lg"
    >
      <slot name="title"></slot>
      <span v-if="title">{{ title }}</span>
      <Tooltip v-if="tooltip" :title="tooltip">
        <QuestionCircleOutlined class="ml-2" />
      </Tooltip>
    </div>
    <slot name="extra"></slot>
  </div>
</template>

<style lang="less" scoped>
.content {
  margin: 10px 0;
  padding: 10px;

  &::before {
    content: '';
    display: inline-block;
    width: 10px;
    height: 10px;
    margin-right: 10px;
    border-radius: 2px;
    background-color: var(--vxe-ui-font-primary-color);
  }

  &.circle::before {
    border-radius: 50%;
  }

  &.rectangle::before {
    align-self: stretch;
    width: 3px;
    height: auto;
  }
}
</style>
