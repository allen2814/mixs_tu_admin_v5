<script setup lang="ts">
import {
  createAppSensitiveApi,
  deleteAppSensitiveApi,
  getAppSensitiveListApi,
} from '#/api';
import TagEdit from '#/views/components/tagEdit/index.vue';

const tagApis = {
  addApi: createAppSensitiveApi,
  deleteApi: deleteAppSensitiveApi,
  fetchApi: getAppSensitiveListApi,
};
</script>

<template>
  <div class="p-2">
    <TagEdit :apis="tagApis" id-key="sensitive_words_id" display-key="name" />
  </div>
</template>
