interface DistributionUsedInfo {
  alias: {
    alias_name: string;
    id: number;
    product_id: number;
    product_name: string;
    spread_type: number;
    type_name: string;
  };
  alias_id: number;
  alias_status: number;
  back_fill_url: null | string;
  created_at: string;
  id: number;
  updated_at: string;
  user: {
    id: number;
    nickname: string;
  };
  user_id: number;
}

export type { DistributionUsedInfo };
