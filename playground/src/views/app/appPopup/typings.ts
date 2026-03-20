/**
 * 弹出位置
 */
export enum PublishPosition {
  Bottom = 'bottom',
  Center = 'center',
}

/** 弹窗表单/保存请求参数 */
export interface PopconfirmFormData {
  [property: string]: any;
  /** 弹出间隔时长，秒 */
  duration: number;
  /** 图片地址（多张） */
  image: string[];
  /** 单日弹出次数上限 */
  limit: number;
  /** 手机系统 */
  platform: number;
  /** 弹出位置 */
  publish_position: PublishPosition;
  /** 跳转路由 */
  redirect_route: string;
  /** 展示路由 */
  show_route: string;
  status: number;
  /** 弹窗名称 */
  title: string;
  /** 弹窗新用户筛选,1=只弹新用户,2=排除新用户,3=全部用户 */
  user_select: number;
  /** 弹窗排除VIP用户群:1=剧集VIP,2=小说VIP,3=SVIP，多选,英文逗号分割 */
  vip_exclude?: string;
}

/** 弹窗列表项 */
export interface PopconfirmInfo extends PopconfirmFormData {
  created_at?: string;
  id: number;
  updated_at?: string;
}
