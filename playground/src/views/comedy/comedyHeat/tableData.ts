import { createHeatDetailColumns } from '#/views/common/heatDetail/tableData';

/** 与广播剧热度列表列配置完全一致，仅首列用漫剧单元格 */
export const columns = createHeatDetailColumns({
  field: 'anime',
  name: 'CellBasicAlbumInfo',
});
