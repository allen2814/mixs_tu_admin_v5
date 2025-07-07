interface RuleItem {
  desc: string;
  give_egold: number;
  give_golden_turnip: number;
  give_svip_days: number;
  give_vip_days: number;
  icon: string;
  id: number;
  money: number;
  original_price: number;
  title: string;
  type_num: number;
}

interface AppRulesInfo {
  children_type: number;
  created_at: string;
  created_by: number;
  effective_date: string;
  id: number;
  invalid_date: string;
  is_default: number;
  money: number;
  name: string;
  original_price: number;
  os: number;
  recharge_type: number;
  remark: null | string;
  rule_module: {
    egold: number[];
    egold_rule: RuleItem[];
    golden_turnip: number[];
    golden_turnip_rule: RuleItem[];
  };
  status: number;
  updated_at: string;
  updated_by: number;
}

export type { AppRulesInfo };
