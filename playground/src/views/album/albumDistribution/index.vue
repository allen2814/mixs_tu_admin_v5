<script setup lang="ts">
import { Card } from 'ant-design-vue';

import { getAlbumDistributionApi } from '#/api';

import TableItem from './components/tableItem.vue';
import { filterSchema } from './formData';
import { columns } from './tableData';

const auth = {
  create: ['distribution:album:save'],
  delete: ['distribution:album:delete'],
  update: ['distribution:album:update'],
};
</script>

<template>
  <div class="p-2">
    <Card>
      <TableItem
        :filter-schema="filterSchema"
        :api="getAlbumDistributionApi"
        :auth="auth"
        :spread-type="1"
        :column="columns"
        row-key="album_id"
      />
    </Card>
  </div>
</template>
