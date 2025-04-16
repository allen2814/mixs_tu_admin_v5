<script lang="ts" setup>
import type { AlbumInfo } from '../../albumAlbum/typings';
import type { AlbumCvInfo } from '../../albumCv/typings';
import type { AlbumCvH5Info } from '../typings';

import type { VxeGridProps } from '#/adapter/vxe-table';

import { computed, h, ref } from 'vue';

import { useAccess } from '@vben/access';
import { useVbenDrawer } from '@vben/common-ui';

import { useDebounceFn } from '@vueuse/core';
import { message, Spin } from 'ant-design-vue';

import { useVbenForm } from '#/adapter/form';
import { useVbenVxeGrid } from '#/adapter/vxe-table';
import {
  createAlbumCvH5Api,
  getAlbumCommentListApi,
  getAlbumCvListApi,
  getAlbumListApi,
  updateAlbumCvH5Api,
} from '#/api';

import { filterSchema } from '../formData';
import { commentColumns } from '../tableData';

const { hasAccessByCodes } = useAccess();

const data = ref<any>({});
const fetching = ref(false);
const cv_id = ref<string>('');
const lead_album_ids = ref<string>('');
const support_album_ids = ref<string>('');
const hot_album_ids = ref<string>('');
const [BaseForm, { getValues, setValues, validate }] = useVbenForm({
  commonConfig: {
    componentProps: {
      class: 'w-4/5',
    },
  },
  layout: 'horizontal',
  schema: [
    {
      component: 'ApiSelect',
      componentProps: () => {
        return {
          afterFetch: (data: { items: AlbumCvInfo[] }) => {
            return data.items?.map((item: AlbumCvInfo) => ({
              label: item?.info?.nickname,
              value: item?.cv_id,
            }));
          },
          allowClear: true,
          api: getAlbumCvListApi,
          filterOption: false,
          notFoundContent: fetching.value ? undefined : null,
          onChange: () => {
            setValues({
              lead_album_ids: [],
              support_album_ids: [],
            });
            init();
          },
          onClear: useDebounceFn(() => {
            cv_id.value = '';
          }, 500),
          onSearch: useDebounceFn((value: string) => {
            cv_id.value = value;
          }, 500),
          params: {
            nickname: cv_id.value,
          },
          showSearch: true,
        };
      },
      fieldName: 'cv_id',
      label: 'Cv',
      renderComponentContent: () => {
        return {
          notFoundContent: fetching.value ? h(Spin) : undefined,
        };
      },
      rules: 'required',
    },
    {
      component: 'ApiSelect',
      componentProps: (values) => {
        if (!values.cv_id) {
          return {
            options: [],
          };
        }
        return {
          afterFetch: (data: { items: AlbumInfo[] }) => {
            return data.items?.map((item: AlbumInfo) => ({
              label: `${item?.info?.name}${item?.info?.series_name}`,
              value: item?.info?.album_id,
            }));
          },
          allowClear: true,
          api: getAlbumListApi,
          filterOption: false,
          mode: 'multiple',
          notFoundContent: fetching.value ? undefined : null,
          onClear: useDebounceFn(() => {
            lead_album_ids.value = '';
          }, 500),
          onSearch: useDebounceFn((value: string) => {
            lead_album_ids.value = value;
          }, 500),
          params: {
            cv_id: values.cv_id,
            cv_type: 1,
            keyword: lead_album_ids.value,
          },
          showSearch: true,
        };
      },
      fieldName: 'lead_album_ids',
      label: '主役剧集',
      renderComponentContent: () => {
        return {
          notFoundContent: fetching.value ? h(Spin) : undefined,
        };
      },
      rules: 'required',
    },
    {
      component: 'ApiSelect',
      componentProps: (values) => {
        if (!values.cv_id) {
          return {
            options: [],
          };
        }
        return {
          afterFetch: (data: { items: AlbumInfo[] }) => {
            return data.items?.map((item: AlbumInfo) => ({
              label: `${item?.info?.name}${item?.info?.series_name}`,
              value: item?.info?.album_id,
            }));
          },
          allowClear: true,
          api: getAlbumListApi,
          filterOption: false,
          mode: 'multiple',
          notFoundContent: fetching.value ? undefined : null,
          onClear: useDebounceFn(() => {
            support_album_ids.value = '';
          }, 500),
          onSearch: useDebounceFn((value: string) => {
            support_album_ids.value = value;
          }, 500),
          params: {
            cv_id: values.cv_id,
            cv_type: 2,
            keyword: support_album_ids.value,
          },
          showSearch: true,
        };
      },
      fieldName: 'support_album_ids',
      label: '协役剧集',
      renderComponentContent: () => {
        return {
          notFoundContent: fetching.value ? h(Spin) : undefined,
        };
      },
      rules: 'required',
    },
    {
      component: 'ApiSelect',
      componentProps: (values) => {
        if (!values.cv_id) {
          return {
            options: [],
          };
        }
        return {
          afterFetch: (data: { items: AlbumInfo[] }) => {
            return data.items?.map((item: AlbumInfo) => ({
              label: `${item?.info?.name}${item?.info?.series_name}`,
              value: item?.info?.album_id,
            }));
          },
          allowClear: true,
          api: getAlbumListApi,
          filterOption: false,
          mode: 'multiple',
          notFoundContent: fetching.value ? undefined : null,
          onClear: useDebounceFn(() => {
            hot_album_ids.value = '';
          }, 500),
          onSearch: useDebounceFn((value: string) => {
            hot_album_ids.value = value;
          }, 500),
          params: {
            cv_id: values.cv_id,
            keyword: hot_album_ids.value,
          },
          showSearch: true,
        };
      },
      fieldName: 'hot_album_ids',
      label: '热播剧集',
      renderComponentContent: () => {
        return {
          notFoundContent: fetching.value ? h(Spin) : undefined,
        };
      },
      rules: 'required',
    },
    {
      component: 'RadioGroup',
      componentProps: {
        options: [
          {
            label: '启用',
            value: 1,
          },
          {
            label: '禁用',
            value: 2,
          },
        ],
      },
      defaultValue: 1,
      fieldName: 'status',
      label: '状态',
      rules: 'required',
    },
  ],
  showDefaultActions: false,
  wrapperClass: 'grid-cols-1',
});

const formOptions: VbenFormProps = {
  collapsed: false,
  schema: filterSchema.filter((item) => {
    if (item.fieldName === 'user_id') {
      return hasAccessByCodes(['user:user:index']);
    }
    return true;
  }),
  showCollapseButton: true,
  submitOnEnter: true,
};

const gridOptions: VxeGridProps<AlbumCvH5Info> = {
  checkboxConfig: {
    highlight: true,
    labelField: 'comment_id',
    reserve: true,
  },
  columns: commentColumns,
  proxyConfig: {
    ajax: {
      query: async ({ page }, formValues) => {
        const { cv_id } = await getValues();
        if (!cv_id) {
          return {
            total: 0,
            items: [],
          };
        }
        return await getAlbumCommentListApi({
          cv_id,
          page: page.currentPage,
          pageSize: page.pageSize,
          show_user: true,
          ...formValues,
        });
      },
    },
  },
  rowConfig: {
    keyField: 'comment_id',
  },
  toolbarConfig: {
    custom: true,
    export: false,
    refresh: true,
    zoom: false,
  },
};
const [Grid, formApi] = useVbenVxeGrid({ formOptions, gridOptions });

function init() {
  formApi.query();
}

const [Drawer, drawerApi] = useVbenDrawer({
  onCancel() {
    data.value.reload?.();
    drawerApi.close();
  },
  onConfirm: async () => {
    const isValid = await validate();
    if (isValid.valid) {
      const formData = (await getValues()) as AlbumCvH5Info;
      const params = {
        ...formData,
        hot_comment_ids: formApi.grid
          .getCheckboxRecords()
          ?.map((item) => item.comment_id),
      };
      try {
        await (data.value.isUpdate
          ? updateAlbumCvH5Api(params, data.value.row?.id)
          : createAlbumCvH5Api(params));
        message.success('操作成功');
        drawerApi.close();
      } catch (error) {
        console.error(error);
      } finally {
        data.value.reload?.();
      }
    }
  },
  onOpenChange: async (isOpen: boolean) => {
    if (isOpen) {
      const init = drawerApi.getData<Record<string, any>>();
      data.value = init;
      if (data.value.isUpdate) {
        setValues(init.row);
      }
    }
  },
});
const titleMap = computed(() => {
  const { isUpdate } = data.value;
  return isUpdate ? '编辑H5CV专场' : '创建H5CV专场';
});
</script>
<template>
  <Drawer destroy-on-close :title="titleMap" class="w-[60%]">
    <BaseForm class="mt-2" />
    <Grid />
  </Drawer>
</template>
