export const filterSchema = [
  {
    component: 'Input',
    fieldName: 'roleNme',
    label: '角色名称',
  },
  {
    component: 'Select',
    componentProps: {
      options: [
        { label: '启用', value: '1' },
        { label: '停用', value: '0' },
      ],
    },
    fieldName: 'status',
    label: '状态',
  },
];

export const formSchema = [
  {
    component: 'Input',
    fieldName: 'name',
    label: '角色名称',
    rules: 'required',
  },
  {
    component: 'Input',
    fieldName: 'code',
    label: '角色值',
    rules: 'required',
  },
  {
    component: 'RadioGroup',
    componentProps: {
      options: [
        { label: '启用', value: 1 },
        { label: '停用', value: 2 },
      ],
      optionType: 'button',
    },
    defaultValue: 1,
    fieldName: 'status',
    label: '状态',
  },
  {
    component: 'Textarea',
    fieldName: 'remark',
    label: '备注',
  },
];

export const permissionSchema = [
  {
    component: 'Input',
    componentProps: {
      disabled: true,
    },
    fieldName: 'name',
    label: '角色名称',
    rules: 'required',
  },
  {
    component: 'Input',
    componentProps: {
      disabled: true,
    },
    fieldName: 'code',
    label: '角色值',
    rules: 'required',
  },
  {
    component: 'Select',
    componentProps: {
      options: [
        { label: '全部数据权限', value: 1 },
        { label: '自定义数据权限', value: 2 },
        { label: '本部门数据权限', value: 3 },
        { label: '本部门及下属部门数据权限', value: 4 },
        { label: '本人数据权限', value: 5 },
      ],
    },
    fieldName: 'data_scope',
    label: '数据权限',
    rules: 'required',
  },
];
