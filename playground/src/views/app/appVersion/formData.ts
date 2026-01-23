export const getFilterSchema = (appType: number) => {
  const baseSchema = [
    {
      component: 'Input',
      fieldName: 'version',
      label: '版本号',
    },
  ];

  // Android 需要构建号，IOS 不需要
  if (appType === 1) {
    baseSchema.unshift({
      component: 'Input',
      fieldName: 'build_number',
      label: '构建号',
    });
  }

  return baseSchema;
};
