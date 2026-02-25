interface AppRingtoneCategoryInfo {
  created_at: string;
  description: string;
  id: number;
  name: string;
  sort_order: number;
  status: 0 | 1;
  updated_at: string;
}

interface AppRingtoneCategoryFormData {
  description?: string; // 可选
  name: string; // 必需
  sort_order?: number; // 可选
  status?: 0 | 1; // 可选，枚举 1 | 0
}

export type { AppRingtoneCategoryFormData, AppRingtoneCategoryInfo };
