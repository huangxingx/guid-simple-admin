export interface Result<T> {
  code: number;
  message: string;
  data: T;
}

export interface PageVO<T> {
  current: number;
  size: number;
  total: number;
  records: T[];
  pages: number;
}

export interface PageQuery {
  current?: number;
  size?: number;
}
