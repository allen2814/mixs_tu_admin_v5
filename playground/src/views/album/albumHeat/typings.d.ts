interface AlbumHeatInfo {
  [key: string]: any;
  album_id: number;
  album_name: string;
  day_click_sum: string;
  decay_coefficient: number;
  heat_value: number;
  initial_value: number;
  minimum_value: number;
  month_click_sum: string;
  series_type: number;
  total_click_sum: string;
  type: number;
  week_click_sum: string;
}

export type { AlbumHeatInfo };
