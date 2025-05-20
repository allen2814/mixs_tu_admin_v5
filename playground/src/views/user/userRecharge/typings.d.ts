interface UserRechargeInfo {
  channel_id: number;
  charge_type: number;
  coupon: string;
  created_at: string;
  currency: string;
  currency_money: number;
  day_time: number;
  day_type: number;
  egold: string;
  id: number;
  ip: string;
  ip_address: string;
  money: number;
  month_time: number;
  name: string;
  nickname: string;
  pay_time: number;
  pay_type: number;
  paysn: string;
  remark: string;
  rule: {
    category_id: number;
    description: string;
    id: number;
    is_activity: number;
    type_id: number;
  };
  rule_id: number;
  sn: string;
  status: number;
  updated_at: string;
  user_id: number;
  user_recharge_amount: string;
  user_recharge_count: number;
}

export type { UserRechargeInfo };
