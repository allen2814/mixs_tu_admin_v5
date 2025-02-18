interface AppAwardInfo {
  [x: string]: any;
  begin_date: string;
  created_at: string;
  created_by: number;
  end_date: string;
  id: number;
  image: string;
  name: string;
  prize_num: number;
  prize_num_used: number;
  prize_rate: number;
  prize_type: number;
  remark: string;
  status: number;
  type: number;
  type_num: number;
  updated_at: string;
  updated_by: number;
}

interface AppAwardFormData extends AppAwardInfo {
  date: [string, string];
  image: string;
  name: string;
  prize_num: number;
  prize_rate: number;
  prize_type: number;
  remark: string;
  status: number;
  type: number;
  type_num: number;
}

export type { AppAwardFormData, AppAwardInfo };
