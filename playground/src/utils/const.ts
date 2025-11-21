/**
 * 作品类型选项
 */
export const ALBUM_TYPE_OPTIONS = [
  { label: '广播剧', value: 1 },
  { label: '有声书', value: 2 },
  { label: '有声剧', value: 3 },
  { label: '音乐', value: 4 },
  { label: '疗愈', value: 5 },
] as const;

/**
 * 根据类型值获取类型标签
 */
export const getAlbumTypeLabel = (value: number): string => {
  const option = ALBUM_TYPE_OPTIONS.find((item) => item.value === value);
  return option?.label || '';
};
