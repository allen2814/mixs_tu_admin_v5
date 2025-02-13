<script setup lang="ts">
import type { AlbumInfo } from './typings';

import type { VbenFormProps } from '#/adapter/form';
import type { VxeGridProps } from '#/adapter/vxe-table';

import { computed } from 'vue';

import { useVbenDrawer, useVbenModal } from '@vben/common-ui';

import { Button, message, Popconfirm, Tag } from 'ant-design-vue';

import { useVbenVxeGrid } from '#/adapter/vxe-table';
import { deleteAlbumApi, getAlbumListApi } from '#/api';
import { filterSchema } from '#/views/album/albumAlbum/formData';

// import CvExtraModal from './component/cvModal.vue';
import ExtraDrawer from './component/drawer.vue';
import RoleExtraDrawer from './component/roleDrawer.vue';
import TeamExtraModal from './component/teamModal.vue';
import { columns } from './tableData';

const { platformType } = defineProps<{
  platformType: string;
}>();

const emit = defineEmits<{
  (e: 'openModal', isUpdate: boolean, row?: AlbumInfo): void;
}>();
const gridColumns = computed(() => {
  const col = columns(init)?.filter((it) => {
    if (platformType === '1' && it.field === 'preview') {
      return false;
    }
    return true;
  });
  return col;
});

const formOptions: VbenFormProps = {
  collapsed: false,
  schema: filterSchema,
  showCollapseButton: true,
  submitOnEnter: true,
};

const gridOptions: VxeGridProps<AlbumInfo> = {
  columns: gridColumns.value,
  proxyConfig: {
    ajax: {
      query: async ({ page }, formValues) => {
        return await getAlbumListApi({
          orderBy: 'album_id',
          orderType: 'desc',
          page: page.currentPage,
          pageSize: page.pageSize,
          platformType,
          ...formValues,
        });
      },
    },
  },
};

const [Grid, { reload }] = useVbenVxeGrid({ formOptions, gridOptions });

const [SoundDrawer, soundDrawerApi] = useVbenDrawer({
  connectedComponent: ExtraDrawer,
});
const openSoundDrawer = (id?: number) => {
  soundDrawerApi.setData({
    album_id: id,
    reload,
  });
  soundDrawerApi.open();
};

const [RoleDrawer, roleDrawerApi] = useVbenDrawer({
  connectedComponent: RoleExtraDrawer,
});
const openRoleDrawer = (id?: number) => {
  roleDrawerApi.setData({
    album_id: id,
    reload,
  });
  roleDrawerApi.open();
};

// const [CvModal, cvModalApi] = useVbenModal({
//   connectedComponent: CvExtraModal,
// });
// const openCvModal = (row: AlbumInfo) => {
//   cvModalApi.setData({
//     reload,
//     row,
//   });
//   cvModalApi.open();
// };

const [TeamModal, teamModalApi] = useVbenModal({
  connectedComponent: TeamExtraModal,
});
const openTeamModal = (id?: number) => {
  teamModalApi.setData({
    album_id: id,
    reload,
  });
  teamModalApi.open();
};
async function init() {
  reload();
}

const deleteAlbum = async (item: AlbumInfo) => {
  const dele = await deleteAlbumApi({ ids: item?.album_id });
  if (dele) {
    message.success('删除成功');
  } else {
    message.warning({
      content: '删除失败',
    });
  }
  init();
};

defineExpose({
  reload,
});
</script>

<template>
  <div>
    <Grid>
      <template #cv_info="{ row }">
        <div v-if="Array.isArray(row.cv_info)" class="whitespace-pre-wrap">
          <Tag
            v-for="(name, index) in row.cv_info"
            :key="index"
            color="#3eb370"
            class="!mr-2 mt-1"
          >
            {{ name }}
          </Tag>
        </div>
      </template>
      <template #tags="{ row }">
        <div v-if="row.info?.tags" class="whitespace-pre-wrap">
          <Tag
            v-for="(name, index) in row.info?.tags?.split(',')"
            :key="index"
            color="#f9778e"
            class="!mr-2 mt-1"
          >
            {{ name }}
          </Tag>
        </div>
      </template>
      <template #action="{ row }">
        <div class="flex justify-between">
          <div>
            <Button
              key="list-update"
              class="anticon"
              type="text"
              @click="openSoundDrawer(row.album_id)"
            >
              音频管理
            </Button>
            <Button
              key="list-update"
              class="anticon"
              type="text"
              @click="emit('openModal', true, row)"
            >
              编辑
            </Button>
          </div>
          <div>
            <Button
              v-if="platformType === '2'"
              key="list-update"
              class="anticon"
              type="text"
            >
              审核
            </Button>
            <!-- <Button
              key="list-update"
              class="anticon"
              type="text"
              @click="openCvModal(row)"
            >
              CV
            </Button> -->
            <Button
              key="list-update"
              class="anticon"
              type="text"
              @click="openTeamModal(row.album_id)"
            >
              制作组
            </Button>
          </div>
          <div>
            <Button
              key="list-delete"
              class="anticon"
              type="text"
              @click="openRoleDrawer(row.album_id)"
            >
              角色组
            </Button>
            <Popconfirm
              cancel-text="否"
              ok-text="是"
              title="确认删除吗？"
              @cancel="() => {}"
              @confirm="deleteAlbum(row)"
            >
              <Button key="list-delete" class="anticon" type="text" danger>
                删除
              </Button>
            </Popconfirm>
          </div>
        </div>
      </template>
    </Grid>
    <SoundDrawer />
    <RoleDrawer />
    <CvModal />
    <TeamModal />
  </div>
</template>

<style scoped lang="less">
.anticon {
  font-weight: 550;
  font-size: 15px;
}
</style>
