interface AppCustomerInfo {
  avatar: string;
  created_at?: string;
  id: number;
  /** 1 平台客服，2 销售；旧数据无该字段时按 1 展示 */
  kefu_type?: 1 | 2;
  name: string;
  platform: 'app' | 'mini' | 'web' | 'wx';
  remark?: string;
  status: 1 | 2;
  updated_at?: string;
  url: string;
}

interface AppCustomerFormData {
  avatar: string;
  kefu_type: 1 | 2;
  name: string;
  platform: 'app' | 'mini' | 'web' | 'wx';
  remark?: string;
  status: 1 | 2;
  url: string;
}

export type { AppCustomerFormData, AppCustomerInfo };
