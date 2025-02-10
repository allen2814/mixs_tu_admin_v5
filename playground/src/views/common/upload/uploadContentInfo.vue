<script setup lang="ts">
const { fontSize = '14px', hw = '1440*1440' } = defineProps<{
  fontSize?: string;
  hw?: string;
  textArray?: string[];
}>();
</script>

<template>
  <div :style="{ fontSize }" class="info">
    <p>1.文件大小＜ 5M，封面尺寸{{ hw }}。</p>
    <p>2.建议作品封面显示作品名等信息。</p>
    <p>
      3.建议使用原创图片、不得使用真人照片及他人有版权的图片，以免引起纠纷。
    </p>
    <p>4.严禁上传色情、暴力、广告宣传或不适合公众观看的图片。</p>
  </div>
</template>

<style scoped lang="less">
.info {
  color: #979797;
}
</style>
