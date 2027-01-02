export interface IResType<T> {
  status: string;
  message: string;
  data?: T;
  reason?: string;
}
