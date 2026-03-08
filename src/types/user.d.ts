export interface UserVO {
  id: number;
  username: string;
  email: string | null;
  phone: string | null;
  status: number; // 0-禁用，1-正常
  statusDesc?: string;
  createTime: string;
  updateTime: string;
}

export interface UserInfo {
  id: string;
  userId: string;
  username: string;
  realName: string;
  email: string;
  avatar: string;
  homePath: string;
  roles: string[];
  introduction: string;
}

export interface LoginParams {
  username: string;
  password: string;
}

export interface LoginResult {
  accessToken: string;
  expiresIn: number;
}

export interface CountryCodeVO {
  id: number;
  code: string;
  nameZh: string;
  nameEn: string;
  callingCode: string | null;
  currencyCode: string | null;
  continent: string | null;
  sort: number;
  status: number;
  statusDesc?: string;
  createTime: string;
  updateTime: string;
}
