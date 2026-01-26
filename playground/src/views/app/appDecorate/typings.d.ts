interface AppDecorateInfo {
  [x: string]: any;
  created_at: string; // 创建时间
  created_by?: number;
  end_time?: string; // 固定有效期结束时间
  id: number; // 装扮ID，从1000开始
  id: number;
  image: string; // 图片
  introduction: string; // 装扮介绍（用户可见）
  name: string; // 装扮名称
  remark?: string; // 备注（仅后台可见）
  start_time?: string; // 固定有效期开始时间
  status: number; // 状态：1-上架，0-下架，2-已过期
  type: number; // 装扮类型：1-身份铭牌，2-头像框
  updated_at?: string;
  updated_by?: number;
  validity_days?: number; // 相对有效期天数
  validity_type: number; // 有效期类型：1-固定有效期，2-相对有效期，3-永久
}

interface AppDecorateFormData extends AppDecorateInfo {
  date?: [string, string]; // 固定有效期的日期范围
  validity_days?: number; // 相对有效期天数
}

export type { AppDecorateFormData, AppDecorateInfo };
