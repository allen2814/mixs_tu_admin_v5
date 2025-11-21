import { ALBUM_TYPE_OPTIONS } from '#/utils';

export const filterSchema = [
  {
    component: 'Input',
    fieldName: 'keyword',
    label: '名称',
  },
  {
    component: 'Input',
    fieldName: 'copyright_source',
    label: '来源',
  },
  {
    component: 'Select',
    componentProps: {
      options: [
        { label: '是', value: '1' },
        { label: '否', value: '2' },
      ],
      placeholder: '请选择是否可上架',
    },
    fieldName: 'check_status',
    label: '是否可上架',
  },
  {
    component: 'Select',
    componentProps: {
      options: ALBUM_TYPE_OPTIONS,
    },
    fieldName: 'album_type',
    label: '作品类型',
  },
];
