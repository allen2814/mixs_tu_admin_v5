interface AlbumSortInfo {
  [x: string]: any;
  intro: null | string;
  name: string;
  parent_id: number;
  sort_order: number;
}

interface AlbumSortModalData {
  [x: string]: any;
  isUpdate: boolean | undefined;
  reload: (params?: Record<string, any>) => Promise<void>;
  row: AlbumSortInfo;
}

export type { AlbumSortInfo, AlbumSortModalData };
