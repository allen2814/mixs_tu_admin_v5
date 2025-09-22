interface AppNotifyInfo {
  click_count: number;
  created_at: string;
  cron_time: number;
  is_read?: number;
  is_subscription?: number;
  jump_url: string;
  message_content: string;
  message_type: number | number[];
  receiver_count: number;
  status: number;
  system_messages_id: number;
  title: string;
  updated_at: string;
  view_count: number;
}

export type { AppNotifyInfo };
