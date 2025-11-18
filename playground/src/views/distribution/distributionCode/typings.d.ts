interface DistributionCodeUser {
  id: number;
  nickname: null | string;
}

interface DistributionCodeInfo {
  created_at: string;
  id: number;
  invitation_code: string;
  is_use: number;
  updated_at: string;
  user: DistributionCodeUser | null;
  user_id: null | number;
}

interface DistributionCodeFormData {
  nums: number;
}

export type {
  DistributionCodeFormData,
  DistributionCodeInfo,
  DistributionCodeUser,
};
