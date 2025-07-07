export interface BaseListApiParams {
  album_id?: number;
  orderBy?: string;
  orderType?: string;
  page?: number;
  pageSize?: number;
  search_key?: number | string;
}

export interface UploadFileParams {
  [key: string]: any;
  // Other parameters
  data?: Recordable;
  // file name
  file: Blob | File;
  // file name
  filename?: string;
  // File parameter interface field name
  name?: string;
}
