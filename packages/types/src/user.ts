import type { BasicUserInfo } from '@vben-core/typings';

/** 用户信息 */
interface UserInfo extends BasicUserInfo {
  /**
   * 用户描述
   */
  desc: string;
  /**
   * 首页地址
   */
  homePath: string;

  /**
   * accessToken
   */
  token: string;
  id: number;
  username: string;
  user_type: string;
  nickname: string;
  phone: string;
  email: string;
  signed: string;
  dashboard: string;
  status: number;
  login_ip: string;
  login_time: string;
  backend_setting: any | null;
  created_by: number;
  updated_by: number;
  created_at: string;
  updated_at: string;
  remark: null | string;
}

export type { UserInfo };
