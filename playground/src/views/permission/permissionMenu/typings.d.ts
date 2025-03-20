interface PermissionMenuInfo {
  [x: string]: any;
  children: PermissionMenuInfo[];
  code: string;
  component: string;
  created_at: string;
  created_by: null | number;
  icon: string;
  id: number;
  is_hidden: number;
  level: string;
  name: string;
  parent_id: number;
  redirect: null | string;
  remark: null | string;
  route: string;
  sort: number;
  status: number;
  type: string;
  updated_at: string;
  updated_by: null | number;
}

export type { PermissionMenuInfo };
