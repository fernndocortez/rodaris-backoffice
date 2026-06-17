import { privateApi } from './index';

export const getDelivers = () =>
  privateApi.get('/deliver');

export const changeStatus = (data? : any) => 
  privateApi.post('/deliver', data);

export const changeNotDeliver = (data? : any) => 
  privateApi.post('/deliver/not-deliver', data);

export const changeDelivered = (data? : any) => 
  privateApi.post('/deliver/delivered', data);
