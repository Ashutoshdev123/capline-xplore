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

 UpdateServiceCode = async ({ body }) => {
    return this.client.patch(HMO_SERVICE_CODES_API_ROUTES.HMO_PCS_PATCH_CODE, body);
  };

  deleteServiceCode = async ({ queryParams: { id } }) => {
    return this.client.delete(`${HMO_SERVICE_CODES_API_ROUTES.HMO_PCS_DELETE_CODE}?id=${id}`);
  };

  getHmoServiceCodes = async ({ queryParams }) => {
      return this.client.get(
        `${HMO_SERVICE_CODES_API_ROUTES.HMO_PCS_GET_CODE.replace(':pcsId', queryParams.pcsId)}?query=${queryParams.query}`
      );
    };

  importServiceCodes = async ({ body }) => {
    return this.client.post(HMO_SERVICE_CODES_API_ROUTES.HMO_PCS_GET_CODE, body);
  };
}
