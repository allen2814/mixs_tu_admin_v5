export interface PromotionRewardChild {
  children?: PromotionRewardChild[];
  cost: number;
  date: string;
  rate: number;
  recharge: number;
}

export interface PromotionRewardInfoItems {
  children: PromotionRewardChild[];
  cost: number;
  date: string;
  rate: string;
  recharge: number;
}

export interface PromotionRewardInfo {
  items: PromotionRewardInfoItems[];
}

export type { PromotionRewardChild, PromotionRewardInfo };
