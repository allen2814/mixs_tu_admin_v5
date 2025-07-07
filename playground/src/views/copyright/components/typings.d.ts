interface CopyrightInfo {
  album: {
    album_id: number;
    cover: string;
    name: string;
  };
  copyright_file: string;
  copyright_source: string;
  cover: string;
  cover: string;
  created_at: string;
  created_by: number;
  days: number;
  end_time: string;
  id: number;
  name: string;
  name: string;
  period_month: number;
  period_year: number;
  remark?: string; // 使用 ? 表示该字段是可选的
  sign_type: string;
  start_time: string;
  type: number;
  type_id: number;
  updated_at: string;
  updated_by: number;
}

interface CopyrightSource {
  field: string;
  keyword: string;
}

interface CopyrightProps {
  activeKey: string;
  auth?: [string][];
  column?: VxeGridProps['columns'];
  createUrl?: string;
  getUrl: string;
  platformType?: string;
  type: number;
  updateUrl?: string;
}

export type { CopyrightInfo, CopyrightProps, CopyrightSource };
