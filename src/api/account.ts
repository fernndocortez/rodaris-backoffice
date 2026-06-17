import { privateApi } from './index';

export const getDetail = () =>
  privateApi.get('/user/data');

export const setDetail = (data : any) =>
  privateApi.put('/user/data', data);

export const updatePassword = (data : any) =>
  privateApi.put('/user/password', data);

export const getAccounts = () =>
  privateApi.get('/accounts');

export const getSegmentAccounts = () =>
  privateApi.get('/accounts/by-segment');