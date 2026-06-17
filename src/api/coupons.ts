import { privateApi } from './index';

export const getCouponById = (uuid : any) =>
  privateApi.get('/coupons/'+uuid);

export const  upsertCoupon = (data : any) => 
  privateApi.post('/coupons/upsert', data);


export const getCoupons = () =>
  privateApi.get('/coupons');

export const setCouponStatus = (data : any) =>
  privateApi.post('/coupons/status', data);

