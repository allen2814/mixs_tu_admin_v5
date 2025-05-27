<script setup lang="ts">
import { Card } from 'ant-design-vue';

import { getAlbumDistributionApi } from '#/api';
import TableItem from '#/views/album/albumDistribution/components/tableItem.vue';

import { filterSchema } from './formData';
import { columns } from './tableData';

const auth = {
  create: ['distribution:story:save'],
  delete: ['distribution:story:delete'],
  update: ['distribution:story:update'],
};
</script>

<template>
  <div class="p-2">
    <Card>
      <TableItem
        :filter-schema="filterSchema"
        :api="getAlbumDistributionApi"
        :auth="auth"
        :spread-type="2"
        :column="columns"
        row-key="user_story_id"
      />
    </Card>
  </div>
</template>
