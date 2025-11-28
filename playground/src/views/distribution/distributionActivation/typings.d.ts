interface DistributionActivationUser {
  id: number;
  nickname: null | string;
}

interface DistributionActivationInfo {
  created_at: string;
  id: number;
  invitation_code: string;
  is_use: number;
  updated_at: string;
  user: DistributionActivationUser | null;
  user_id: null | number;
}

interface DistributionActivationFormData {
  nums: number;
}

export type {
  DistributionActivationFormData,
  DistributionActivationInfo,
  DistributionActivationUser,
};
