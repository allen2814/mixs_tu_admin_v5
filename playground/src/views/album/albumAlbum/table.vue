<script setup lang="ts">
import type { AlbumInfo } from './typings';

import type { VbenFormProps } from '#/adapter/form';
import type { VxeGridProps } from '#/adapter/vxe-table';

import { ref } from 'vue';
import { useRouter } from 'vue-router';

import { useVbenDrawer, useVbenModal } from '@vben/common-ui';

import { Button, message, Popconfirm, Tag } from 'ant-design-vue';

import { useVbenVxeGrid } from '#/adapter/vxe-table';
import {
  deleteAlbumApi,
  ExportFileApi,
  getAlbumBaiduDetailApi,
  getAlbumListApi,
  updateAlbumBaiduApi,
} from '#/api';
import { createTabTableReload, useActivatedReload } from '#/utils';
import PromotionDiskModal from '#/views/common/promotion/promotionDiskModal.vue';
import TagsMoreModal from '#/views/components/TagsMoreModal.vue';

import BuyoutExtraModal from './component/buyoutModal.vue';
import CopyrightExtraModal from './component/copyrightModal.vue';
import CvExtraDrawer from './component/cvDrawer.vue';
import ExtraDrawer from './component/drawer.vue';
import FeeExtraModal from './component/feeModal.vue';
import ExtraModal from './component/modal.vue';
import PayExtraModal from './component/payModal.vue';
import ReviewExtraModal from './component/reviewModal.vue';
import RoleExtraDrawer from './component/roleDrawer.vue';
import SpreadExtraDrawer from './component/spreadDrawer.vue';
import TeamExtraModal from './component/teamModal.vue';
import { filterSchema } from './formData';
import { columns } from './tableData';

const props = defineProps<{
  platformType: string;
}>();

const router = useRouter();
const formRef = ref<Record<string, any>>({});

function buildColumns(platformType: string) {
  return columns(init)?.map((col) => {
    if (col.field === 'preview') {
      return {
        ...col,
        visible: platformType === '2',
      };
    }
    return col;
  });
}

const previewColumnRules = () => [
  { field: 'preview', visible: () => props.platformType === '2' },
];

const formOptions: VbenFormProps = {
  collapsed: false,
  schema: filterSchema,
  showCollapseButton: true,
  submitOnEnter: true,
};

const gridOptions: VxeGridProps<AlbumInfo> = {
  columns: buildColumns(props.platformType),
  proxyConfig: {
    ajax: {
      query: async ({ page }, formValues) => {
        formRef.value = formValues ?? {};
        return await getAlbumListApi({
          orderBy: 'album_id',
          orderType: 'desc',
          page: page.currentPage,
          pageSize: page.pageSize,
          ...formValues,
          platformType: props.platformType,
        });
      },
    },
  },
};

const [Grid, gridApi] = useVbenVxeGrid({ formOptions, gridOptions });

const reloadOnTabChange = createTabTableReload(gridApi, {
  columnVisibility: previewColumnRules(),
});

// 路由 keep-alive 激活时重新请求数据
useActivatedReload(gridApi);

const [Modal, modalApi] = useVbenModal({
  connectedComponent: ExtraModal,
});
const openModal = (isUpdate?: boolean, row?: AlbumInfo) => {
  modalApi.setData({
    isUpdate,
    reload: gridApi.query,
    row,
  });
  modalApi.open();
};

const [SoundDrawer, soundDrawerApi] = useVbenDrawer({
  connectedComponent: ExtraDrawer,
});
const openSoundDrawer = (id?: number) => {
  soundDrawerApi.setData({
    album_id: id,
    platformType: props.platformType,
    reload: gridApi.query,
  });
  soundDrawerApi.open();
};

const [RoleDrawer, roleDrawerApi] = useVbenDrawer({
  connectedComponent: RoleExtraDrawer,
});
const openRoleDrawer = (id?: number) => {
  roleDrawerApi.setData({
    album_id: id,
    reload: gridApi.query,
  });
  roleDrawerApi.open();
};

const [CvDrawer, cvDrawerApi] = useVbenDrawer({
  connectedComponent: CvExtraDrawer,
});
const openCvDrawer = (row: AlbumInfo) => {
  cvDrawerApi.setData({
    reload: gridApi.query,
    row,
  });
  cvDrawerApi.open();
};

const [SpreadDrawer, spreadDrawerApi] = useVbenDrawer({
  connectedComponent: SpreadExtraDrawer,
});
const openSpreadDrawer = (row: AlbumInfo) => {
  spreadDrawerApi.setData({
    album_id: row.album_id,
    reload: gridApi.query,
  });
  spreadDrawerApi.open();
};

const [ReviewModal, reviewModalApi] = useVbenModal({
  connectedComponent: ReviewExtraModal,
});
const openReviewModal = (row: AlbumInfo) => {
  reviewModalApi.setData({
    id: row.album_id,
    path: '/album/album/review',
    reload: gridApi.query,
    row,
  });
  reviewModalApi.open();
};

const [TeamModal, teamModalApi] = useVbenModal({
  connectedComponent: TeamExtraModal,
});
const openTeamModal = (id?: number) => {
  teamModalApi.setData({
    album_id: id,
    reload: gridApi.query,
  });
  teamModalApi.open();
};

const [BuyoutModal, buyoutModalApi] = useVbenModal({
  connectedComponent: BuyoutExtraModal,
});
const openBuyoutModal = (row: AlbumInfo) => {
  buyoutModalApi.setData({
    album_id: row.album_id,
    reload: gridApi.query,
  });
  buyoutModalApi.open();
};

const [CopyrightModal, copyrightModalApi] = useVbenModal({
  connectedComponent: CopyrightExtraModal,
});
const openCopyrightModal = (row: AlbumInfo) => {
  copyrightModalApi.setData({
    album_id: row.album_id,
    reload: gridApi.query,
  });
  copyrightModalApi.open();
};

const [FeeModal, feeModalApi] = useVbenModal({
  connectedComponent: FeeExtraModal,
});
const openFeeModal = (row?: AlbumInfo | null) => {
  feeModalApi.setData({
    reload: gridApi.query,
    row,
  });
  feeModalApi.open();
};

const [PayModal, payModalApi] = useVbenModal({
  connectedComponent: PayExtraModal,
});
const openPayModal = (row?: AlbumInfo | null) => {
  payModalApi.setData({
    reload: gridApi.query,
    row,
  });
  payModalApi.open();
};

const [BaiduModal, baiduModalApi] = useVbenModal({
  connectedComponent: PromotionDiskModal,
});
const openBaiduModal = (row: AlbumInfo) => {
  baiduModalApi.setData({
    entityId: row.album_id,
    getDetail: getAlbumBaiduDetailApi,
    reload: gridApi.query,
    update: updateAlbumBaiduApi,
  });
  baiduModalApi.open();
};

const [TagsMoreModalComp, tagsMoreModalApi] = useVbenModal({
  connectedComponent: TagsMoreModal,
});
const openTagsMoreModal = (tags: string[], title = '全部标签') => {
  tagsMoreModalApi.setData({ tags, title });
  tagsMoreModalApi.open();
};

function getTagList(tagsStr: string | undefined): string[] {
  if (!tagsStr) return [];
  return tagsStr
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);
}

const handleSaving = (row: any) => {
  router.push({
    path: '/story/saving',
    query: {
      type: 2,
      user_story_id: row.album_id,
    },
  });
};
const handleCreator = () => {
  window.open(
    `http://author.xiread.cn/albums/album?sign=creator-u&type=2`,
    '_blank',
  );
};

async function init() {
  gridApi.query();
}

const exportData = async () => {
  await ExportFileApi(
    { ...formRef.value, platformType: props.platformType },
    '广播剧列表.xlsx',
    '/album/album/export',
  );
};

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
  reload: gridApi.query,
  reloadOnTabChange,
});
</script>

<template>
  <div>
    <Grid>
      <template #toolbar-tools>
        <Button @click="exportData" class="mr-2">导出</Button>
        <Button
          type="primary"
          @click="openModal()"
          v-access:code="['album:album:save']"
        >
          创建广播剧
        </Button>
      </template>
      <template #cv_info="{ row }">
        <div
          v-if="Array.isArray(row.cv_info) && row.cv_info.length > 0"
          class="flex flex-wrap items-center gap-x-2 gap-y-1 whitespace-pre-wrap"
        >
          <Tag
            v-for="(name, index) in row.cv_info.length > 5
              ? row.cv_info.slice(0, 5)
              : row.cv_info"
            :key="index"
            color="#3eb370"
            class="!mr-0 mt-1"
          >
            {{ name }}
          </Tag>
          <Button
            v-if="row.cv_info.length > 5"
            type="link"
            class="!h-auto !p-0 text-xs"
            @click.stop="openTagsMoreModal(row.cv_info, '主役')"
          >
            查看更多
          </Button>
        </div>
      </template>
      <template #tags="{ row }">
        <div
          v-if="row.info?.tags"
          class="flex flex-wrap items-center gap-x-2 gap-y-1 whitespace-pre-wrap"
        >
          <Tag
            v-for="(name, index) in getTagList(row.info?.tags).length > 5
              ? getTagList(row.info?.tags).slice(0, 5)
              : getTagList(row.info?.tags)"
            :key="index"
            color="#f9778e"
            class="!mr-0 mt-1"
          >
            {{ name }}
          </Tag>
          <Button
            v-if="getTagList(row.info?.tags).length > 5"
            type="link"
            class="!h-auto !p-0 text-xs"
            @click.stop="
              openTagsMoreModal(getTagList(row.info?.tags), '全部标签')
            "
          >
            查看更多
          </Button>
        </div>
      </template>
      <template #action="{ row }">
        <div>
          <Button
            v-access:code="['album:audio:index']"
            key="list-album-sound"
            class="anticon"
            type="text"
            @click="openSoundDrawer(row.album_id)"
          >
            音频管理
          </Button>
          <Button
            key="list-album-update"
            class="anticon"
            type="text"
            v-access:code="['album:album:update']"
            @click="openModal(true, row)"
          >
            编辑
          </Button>
          <Button
            v-access:code="['album:material:index']"
            key="list-album-spread-sound"
            class="anticon"
            type="text"
            @click="openSpreadDrawer(row)"
          >
            素材推广
          </Button>
        </div>
        <div>
          <Button
            key="list-album-cv"
            class="anticon"
            type="text"
            @click="openCvDrawer(row)"
            v-access:code="['album:cv:index']"
          >
            CV
          </Button>
          <Button
            key="list-album-team"
            class="anticon"
            type="text"
            @click="openTeamModal(row.album_id)"
            v-access:code="['album:team:index', 'album:team:bind']"
          >
            制作组
          </Button>
          <Button
            key="list-album-role"
            class="anticon"
            type="text"
            @click="openRoleDrawer(row.album_id)"
            v-access:code="['album:role:index']"
          >
            角色组
          </Button>
        </div>
        <div>
          <Button
            key="list-album-buyout"
            class="anticon"
            type="text"
            @click="openBuyoutModal(row)"
            v-access:code="['album:buyout:info']"
          >
            买断设置
          </Button>
          <Button
            v-show="props.platformType === '2'"
            key="list-album-review"
            class="anticon"
            type="text"
            @click="openReviewModal(row)"
            v-access:code="['album:album:review', 'album:album:update']"
            :disabled="row.review !== 3"
          >
            {{ row.review === 3 ? '审核' : '已审核' }}
          </Button>
          <Button
            key="list-album-copyright"
            class="anticon"
            type="text"
            @click="openCopyrightModal(row)"
            v-access:code="['album:copyright:info']"
          >
            版权
          </Button>
        </div>
        <div>
          <Button
            key="list-story-fee"
            class="anticon"
            type="text"
            @click="openFeeModal(row)"
            v-access:code="['novel:manuscript:save']"
          >
            分成编辑
          </Button>
          <Button
            key="list-story-saving"
            class="anticon"
            type="text"
            @click="handleSaving(row)"
            v-access:code="['novel:manuscript:index']"
          >
            分成明细
          </Button>
        </div>
        <div>
          <Button
            key="list-story-pay"
            class="anticon"
            type="text"
            @click="openPayModal(row)"
            v-access:code="['novel:remittance:save']"
          >
            打款编辑
          </Button>
          <Button
            key="list-story-pay"
            class="anticon"
            type="text"
            @click="handleCreator()"
            v-access:code="['novel:manuscript:index']"
          >
            前往创作者
          </Button>
        </div>
        <div>
          <Button
            key="list-album-preview"
            class="anticon"
            type="text"
            @click="openBaiduModal(row)"
            v-access:code="['album:promotion:update']"
          >
            推广网盘编辑
          </Button>
        </div>
        <Popconfirm
          cancel-text="否"
          ok-text="是"
          title="确认删除吗？"
          @cancel="() => {}"
          @confirm="deleteAlbum(row)"
        >
          <Button
            key="list-album-delete"
            class="anticon"
            type="text"
            danger
            v-access:code="['album:album:delete']"
          >
            删除
          </Button>
        </Popconfirm>
      </template>
    </Grid>
    <SoundDrawer />
    <RoleDrawer />
    <CvDrawer />
    <SpreadDrawer />
    <Modal />
    <TagsMoreModalComp />
    <TeamModal />
    <ReviewModal />
    <SpreadModal />
    <BuyoutModal />
    <CopyrightModal />
    <FeeModal />
    <PayModal />
    <BaiduModal />
  </div>
</template>

<style scoped lang="less">
.anticon {
  font-weight: 550;
  font-size: 15px;
}
</style>
