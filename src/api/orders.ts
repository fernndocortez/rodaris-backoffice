import { privateApi } from './index';

export const getOrders = () =>
  privateApi.get('/order/list');

export const getOrderDetail = (uuid : any) =>
  privateApi.get('/order/'+uuid+'/detail');

export const getStats = () => 
  privateApi.get('/order/list-stats')

export const setOrderStatus = (data : any) => 
  privateApi.post('/order/status', data);

