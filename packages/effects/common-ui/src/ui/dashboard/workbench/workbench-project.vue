<script setup lang="ts">
import type { WorkbenchProjectItem } from '../typing';

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  VbenIcon,
} from '@vben-core/shadcn-ui';

interface Props {
  items?: WorkbenchProjectItem[];
  title: string;
}

defineOptions({
  name: 'WorkbenchProject',
});

withDefaults(defineProps<Props>(), {
  items: () => [],
});

defineEmits(['click']);
</script>

<template>
  <Card>
    <CardHeader class="py-4">
      <CardTitle class="text-lg">{{ title }}</CardTitle>
    </CardHeader>
    <CardContent class="flex flex-wrap p-0">
      <template v-for="item in items" :key="item.title">
        <div
          class="border-border group w-full cursor-pointer border-r border-t p-4 transition-all hover:shadow-xl md:w-1/2 lg:w-1/5"
        >
          <div class="flex items-center justify-around">
            <VbenIcon
              :color="item.color"
              :icon="item.icon"
              class="size-8 transition-all duration-300 group-hover:scale-110"
              @click="$emit('click', item)"
            />
            <span class="ml-4 text-lg font-medium">{{ item.title }}</span>
          </div>
          <template v-if="item.arrayContent?.length">
            <div
              class="mt-4 flex items-center justify-center"
              v-for="i in item.arrayContent"
              :key="i.label"
            >
              <div>{{ i.label }}：</div>
              <div class="text-2xl font-semibold">
                {{ i.valueContent }}
              </div>
            </div>
          </template>
          <div class="mt-8 flex justify-center text-2xl font-semibold" v-else>
            {{ item.content }}
          </div>
        </div>
      </template>
    </CardContent>
  </Card>
</template>
