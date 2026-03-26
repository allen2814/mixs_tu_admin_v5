interface ComedyCategoryInfo {
  category_id: number;
  id: number;
  name: string;
}

interface ComedyCategoryFormData {
  category_id: number;
  id?: number;
  name: string;
}

export type { ComedyCategoryFormData, ComedyCategoryInfo };
