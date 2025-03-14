interface PermissionUserDept {
  [x: string]: any;
  children?: PermissionUserDept[];
  id: number;
  label: string;
  parent_id: number;
  value: number;
}

export type { PermissionUserDept };
