interface PermissionRoleInfo {
  [x: string]: any;
  intro: null | string;
  isUpdate: boolean | undefined;
  name: string;
  parent_id: number;
  reload: (params?: Record<string, any>) => Promise<void>;
  row: {
    code: string;
    created_at: string;
    created_by: number;
    data_scope: number;
    id: number;
    name: string;
    remark: string;
    sort: number;
    status: number;
    updated_at: string;
    updated_by: number;
  };
  sort_order: number;
}

export type { PermissionRoleInfo };
