interface SystemCrontabInfo extends SystemCustomInfo {
  [x: string]: any;
  created_at: string;
  created_by: number;
  crontab_type: string;
  custom_id: null | number;
  id: number;
  name: string;
  parameter: string;
  remark: string;
  rule: string;
  singleton: number;
  status: number;
  target: string;
  type: number;
  updated_at: string;
  updated_by: number;
}

interface SystemCrontabLogInfo {
  [x: string]: any;
  created_at: string;
  crontab_id: number;
  exception_info: string;
  id: number;
  name: string;
  parameter: string;
  status: number;
  target: string;
}

interface SystemFormData extends SystemCrontabInfo {
  [x: string]: any;
}
export type { SystemCrontabInfo, SystemCrontabLogInfo, SystemFormData };
