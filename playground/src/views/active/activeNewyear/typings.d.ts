interface NewYearOrderInfo {
  address: string; // 地址
  city: string; // 城市
  created_at: string;
  detail_address: string; // 详细地址
  district: string; // 区县
  id: number;
  item_amount: number; // 商品数量
  item_name: string; // 商品名称
  logistics_amount: string; // 物流费用
  logistics_sn: string; // 物流单号
  order_total_amount: string; // 订单总金额
  pay_time: number; // 支付时间戳
  pay_type: number; // 支付类型
  paysn: string; // 支付单号
  province: string; // 省份
  province_area_code: number; // 省份区域代码
  receiver: string; // 收货人
  receiver_phone: string; // 收货人电话
  remark: string; // 备注
  sn: string; // 订单号
  status: number; // 0: 待支付, 1: 待发货, 2: 已发货, 3: 已退款
  updated_at: string;
  user: {
    avatar: string;
    nickname: string;
    user_id: number;
  };
  user_id: number;
}

interface ShipFormData {
  order_id: number;
  tracking_number: string;
}

interface RefundFormData {
  order_id: number;
}

interface NoteFormData {
  order_id: number;
  remark: string;
}

export type { NewYearOrderInfo, NoteFormData, RefundFormData, ShipFormData };
