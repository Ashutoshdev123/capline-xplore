/* eslint-disable arrow-body-style */

import axiosClient from '../client/axios';
import { SERVICE_CODES_API_ROUTES } from './constants';

export class ServiceCodesAPIService {
  constructor() {
    this.client = axiosClient;
  }

  getServiceCodes = async ({ queryParams }) => {
    return this.client.get(
      `${SERVICE_CODES_API_ROUTES.CODE_BY_PLAN_ID.replace(':planId', queryParams.planId)}?query=${queryParams.query}`
    );
  };

  CreateServiceCode = async ({ body }) => {
    return this.client.post(SERVICE_CODES_API_ROUTES.BASE_PATH, body);
  };

  UpdateServiceCode = async ({ body }) => {
    return this.client.patch(SERVICE_CODES_API_ROUTES.UPDATE_CODE_MAP, body);
  };

  deleteServiceCode = async ({ queryParams: { id } }) => {
    return this.client.delete(`${SERVICE_CODES_API_ROUTES.DELETE_CODE_MAP}?id=${id}`);
  };

  importServiceCodes = async ({ body }) => {
    return this.client.post(SERVICE_CODES_API_ROUTES.IMPORT_SERVICE_CODES, body);
  };

  serviceCodesBulkUpload = async ({ body }) => {
    return this.client.post(SERVICE_CODES_API_ROUTES.SERVICE_CODES_BULK_UPLOAD, body);
  };

  deleteManyCodes = async ({ queryParams: { ids } }) => {
  return this.client.delete(`${SERVICE_CODES_API_ROUTES.DELETE_MANY_CODES}`, { params: { ids } });
};

}
