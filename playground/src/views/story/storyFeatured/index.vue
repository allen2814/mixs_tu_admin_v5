<script lang="ts" setup>
import { ref } from 'vue';

import Featured from '#/views/album/albumFeatured/index.vue';

const type = ref<number>(2);
</script>

<template>
  <div>
    <Featured :type-props="type" />
  </div>
</template>
