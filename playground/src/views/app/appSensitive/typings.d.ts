interface AppSensitiveInfo {
  name: string;
  sensitive_words_id?: number;
}

interface AppSensitiveFormData extends AppSensitiveInfo {
  [x: string]: any;
}

export type { AppSensitiveFormData, AppSensitiveInfo };
