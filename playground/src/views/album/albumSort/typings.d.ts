interface SortInfo {
  [x: string]: any;
  intro: null | string;
  name: string;
  parent_id: number;
  sort_order: number;
}

interface SortModalData {
  [x: string]: any;
  isUpdate: boolean | undefined;
  reload: (params?: Record<string, any>) => Promise<void>;
  row: SortInfo;
}

export type { SortInfo, SortModalData };
