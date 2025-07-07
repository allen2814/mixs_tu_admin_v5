export interface AppPaymentDetail {
  count: number;
  rate: number;
}

export interface AppPaymentInfoItems {
  date: string;
  detail: AppPaymentDetail[];
}

export interface AppPaymentInfo {
  items: AppPaymentInfoItems[];
}

export type { AppPaymentDetail, AppPaymentInfo, AppPaymentInfoItems };
