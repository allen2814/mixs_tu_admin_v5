interface DistributionOrderInfo {
  created_at: string;
  daily_income: string;
  id: number;
  income_date: string;
  updated_at: string;
  user: {
    id: 1;
    nickname: string;
  };
  user_id: number;
}

export type { DistributionOrderInfo };
