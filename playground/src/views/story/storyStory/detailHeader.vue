<script setup lang="ts">
import { EllipsisText } from '@vben/common-ui';

import { Image, Tag } from 'ant-design-vue';

import Banner from '#/views/components/banner.vue';

const { item, menuList, totalChapters } = defineProps<{
  item?: any;
  menuList?: any[];
  /** 全部章节数（分页总数） */
  totalChapters?: number;
}>();
</script>

<template>
  <div class="flex flex-col items-center">
    <div class="my-1.5 mt-3 rounded-md">
      <Image
        :height="140"
        :src="item?.cover_image"
        :width="105"
        class="rounded-md"
      />
    </div>
    <div class="text-xl font-bold">
      {{ item?.title }}
    </div>
    <div class="my-1.5 text-gray-400">Story_Id：{{ item?.user_story_id }}</div>
    <div class="mb-1.5 text-gray-400">
      {{ String(item?.status) === '1' ? '已发布' : '待发布' }} | 共{{
        totalChapters ?? menuList?.length ?? 0
      }}章
    </div>
  </div>
  <Banner
    v-if="item?.intro || Array.isArray(item?.tags)"
    :style="{ margin: '0' }"
    is-circle
    title="作品简介"
  />
  <div v-if="Array.isArray(item?.tags)" class="mb-3 pl-2.5">
    <Tag
      v-for="it in item?.tags"
      :key="it"
      :bordered="false"
      color="hsl(var(--primary))"
    >
      {{ it }}
    </Tag>
  </div>
  <div class="p-2.5 pt-0 text-gray-400">
    <EllipsisText :line="2" class="max-w-96">{{ item?.summary }}</EllipsisText>
  </div>
</template>

<style scoped lang="less">
.class {
  padding: 20px;
  border: 1px solid #ddd;
  background-color: #f9f9f9;
}
</style>
