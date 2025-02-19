interface SystemAttachmentInfo {
  [x: string]: any;
  created_at: string;
  created_by: number;
  hash: string;
  id: number;
  mime_type: string;
  object_name: string;
  origin_name: string;
  remark: null | string;
  size_byte: number;
  size_info: string;
  storage_mode: number;
  storage_path: string;
  suffix: string;
  updated_at: string;
  updated_by: number;
  url: string;
}

interface SystemAttachmentFormData extends SystemAttachmentInfo {
  [x: string]: any;
}

export type { SystemAttachmentFormData, SystemAttachmentInfo };
