import { privateApi } from './index';

export const getStats = (month : any, year : any) =>
  privateApi.get(`/dashboard`);
