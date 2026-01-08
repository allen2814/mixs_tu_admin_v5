interface AppCustomerInfo {
  avatar: string;
  created_at?: string;
  id: number;
  name: string;
  platform: 'app' | 'mini' | 'web' | 'wx';
  remark?: string;
  status: 1 | 2;
  updated_at?: string;
  url: string;
}

interface AppCustomerFormData {
  avatar: string;
  name: string;
  platform: 'app' | 'mini' | 'web' | 'wx';
  remark?: string;
  status: 1 | 2;
  url: string;
}

export type { AppCustomerFormData, AppCustomerInfo };
