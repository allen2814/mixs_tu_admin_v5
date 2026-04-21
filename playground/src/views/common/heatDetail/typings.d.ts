/** 广播剧 / 漫剧 热度明细列表行（列表接口字段略有差异时通过 normalize 对齐） */
export interface HeatDetailRow {
  [key: string]: any;
  album_id?: number;
  album_name?: string;
  anime?: Record<string, any>;
  anime_id?: number;
  day_click_sum?: string;
  decay_coefficient?: number;
  /** 漫剧接口当前热度字段名 */
  heat?: number;
  heat_value?: number;
  /** 漫剧热度明细表主键，编辑接口常带此 id */
  id?: number;
  initial_value?: number;
  minimum_value?: number;
  month_click_sum?: string;
  name?: string;
  series_type?: number;
  total_click_sum?: string;
  type?: number;
  week_click_sum?: string;
}

/** 打开热度编辑弹窗时注入的数据 */
export interface HeatDetailModalData {
  chartApi: (params: any) => Promise<any>;
  chartIdKey: string;
  /** 行上取折线图 id 的字段，默认与 chartIdKey 相同（漫剧为 anime_id） */
  chartRowField?: string;
  /** 打开弹窗后拉取详情并合并进表单（如漫剧 rank/detail） */
  loadRowDetail?: (entityId: number) => Promise<Record<string, any>>;
  reload?: () => void;
  row: HeatDetailRow;
  rowIdKey: keyof HeatDetailRow & string;
  titleKey: keyof HeatDetailRow & string;
  updateHeat: (params: HeatDetailRow, id: number) => Promise<unknown>;
}
