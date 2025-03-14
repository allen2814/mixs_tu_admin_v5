import { h } from 'vue';

import { Tag } from 'ant-design-vue';

export const renderTag = (
  value: number,
  textMap: { [key: string]: string },
  colorMap: { [key: string]: string },
) => {
  const valueStr = String(value) as keyof typeof textMap;
  return h(Tag, { color: colorMap[valueStr] }, () => textMap[valueStr]);
};
