interface AppRuleInfo {
  [x: string]: any;
  activity_end_time: null | string;
  activity_give_egold: string;
  activity_money: number;
  activity_start_time: null | string;
  category_id: number;
  code: string;
  coupon: string;
  desc_1: string;
  desc_2: string;
  desc_3: string;
  description: string;
  egold: string;
  icon: string;
  id: number;
  is_activity: number;
  is_svip: number;
  is_vip: number;
  money: number;
  month_time: number;
  name: string;
  sort_order: number;
  status: number;
  type_id: number;
}

interface AppRuleFormData extends AppRuleInfo {
  id: number;
}

export type { AppRuleFormData, AppRuleInfo };
