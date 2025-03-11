/* eslint-disable arrow-body-style */

import axiosClient from '../client/axios';
import { HMO_SERVICE_CODES_API_ROUTES } from './constants';

export class HmoServiceCodesAPIService {
  constructor() {
    this.client = axiosClient;
  }

  CreateServiceCode = async ({ body }) => {
    return this.client.post(HMO_SERVICE_CODES_API_ROUTES.BASE_PATH, body);
  };

 updateServiceCode = async ({ body }) => {
    return this.client.patch(HMO_SERVICE_CODES_API_ROUTES.HMO_PCS_PATCH_CODE, body);
  };

  deleteServiceCode = async ({ queryParams: { id } }) => {
    return this.client.delete(`${HMO_SERVICE_CODES_API_ROUTES.HMO_PCS_DELETE_CODE}?id=${id}`);
  };

  deleteManyCodes = async ({ queryParams: { ids } }) => {
    return this.client.delete(`${HMO_SERVICE_CODES_API_ROUTES.HMO_PCS_DELETE_MANY_CODE}`, { params: { ids } });
  };

  getHmoServiceCodes = async ({ queryParams }) => {
      return this.client.get(
        `${HMO_SERVICE_CODES_API_ROUTES.HMO_PCS_GET_CODE.replace(':id', queryParams.pcsId)}?query=${queryParams.query}`
      );
    };

  importServiceCodes = async ({ body }) => {
    return this.client.post(HMO_SERVICE_CODES_API_ROUTES.HMO_IMPORT_SERVICE_CODE, body);
  };

  serviceCodesBulkUpload = async ({ body }) => {
      return this.client.post(HMO_SERVICE_CODES_API_ROUTES.HMO_SERVICE_CODE_BULK_UPLOAD, body);
    };
}
