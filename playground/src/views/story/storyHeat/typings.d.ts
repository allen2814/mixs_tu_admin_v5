interface StoryHeatInfo {
  [key: string]: any;
  day_click_sum: string;
  decay_coefficient: number;
  heat_value: number;
  initial_value: number;
  minimum_value: number;
  month_click_sum: string;
  series_type: number;
  story_id: number;
  story_name: string;
  total_click_sum: string;
  type: number;
  week_click_sum: string;
}

export type { StoryHeatInfo };
