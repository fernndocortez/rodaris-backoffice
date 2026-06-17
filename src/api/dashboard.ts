import { privateApi } from './index';

export const getDashboard = () =>
  privateApi.get('/dashboard');

export const setOrderStatus = (data : any) => 
  privateApi.post('/order/status', data);

export const getDashboardOrders = () => 
  privateApi.get('/dashboard/orders')