interface FlashSaleActivityInfo {
  created_at: string;
  discount: number;
  display_end_time: string;
  display_start_time: string;
  id: number;
  image: string;
  remark: string;
  sale_end_time: string;
  sale_start_time: string;
  status: string;
  title: string;
  updated_at: string;
}

interface FlashSaleActivityFormData {
  discount: number;
  display_time: [string, string];
  image: string;
  remark?: string;
  sale_time: [string, string];
  title: string;
}

interface FlashSaleProductInfo {
  activity_title: string;
  album_cover: string;
  album_id: number;
  album_name: string;
  album_status: number;
  buyout_price: number;
  flash_sale_id: number;
  id: number;
  sort_order: number;
}

interface FlashSaleProductFormData {
  album_id?: number;
  goods_id: number;
  goods_type: number;
  sort_order: number;
  story_id?: number;
}

export type {
  FlashSaleActivityFormData,
  FlashSaleActivityInfo,
  FlashSaleProductFormData,
  FlashSaleProductInfo,
};
