import { privateApi } from './index';

export const getProducts = () =>
  privateApi.get('/products');

export const getProductsGrouped = () =>
  privateApi.get('/products/grouped');

export const getProductDetail = (uuid : any) =>
  privateApi.get('/products/' + uuid + '/detail');

export const upsertProduct = (data: FormData) => {
  return privateApi.post('/products', data, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
};

export const scheduleProducts = (data : any) => 
  privateApi.post('/products/schedule', data);

export const getScheduleProducts = (data : any) =>
  privateApi.get(`/products/schedule?startDate=${data.startDate}&endDate=${data.endDate}`);

export const setProductStatus = (data : any) =>
  privateApi.post('/products/status', data);

export const setProductCurrentlyStatus = (data : any) => 
  privateApi.post('/products/currently_status', data)