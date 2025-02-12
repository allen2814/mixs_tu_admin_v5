interface AppVersionInfo {
  app_type: number;
  build_number: number;
  salt: string;
  update_log: string;
  update_time: string;
  url: string[];
  version: string;
}

interface AppVersionFormData extends AppVersionInfo {
  [x: string]: any;
}

export type { AppVersionFormData, AppVersionInfo };
