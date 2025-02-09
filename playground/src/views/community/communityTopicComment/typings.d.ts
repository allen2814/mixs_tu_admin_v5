interface StorySortInfo {
  [x: string]: any;
  intro: null | string;
  name: string;
  parent_id: number;
  sort_order: number;
}

interface StorySortModalData {
  [x: string]: any;
  isUpdate: boolean | undefined;
  reload: (params?: Record<string, any>) => Promise<void>;
  row: AlbumSortInfo;
}

export type { StorySortInfo, StorySortModalData };
