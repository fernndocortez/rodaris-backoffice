import { privateApi } from './index';

export const updateSystem = (data : any) =>
  privateApi.post('/system/status', data);

export const getSystem = () =>
  privateApi.get('/system/status');
