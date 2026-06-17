import { privateApi } from './index';

export const getGeozones = () =>
  privateApi.get('/geozone');

export const getGeozoneById = (uuid : any) =>
  privateApi.get('/geozone/'+uuid+'/detail');

export const upsertGeozone = (data : any) =>
  privateApi.post('/geozone', data);

export const setGeozoneStatus = (data : any) =>
  privateApi.post('/geozone/status', data);
