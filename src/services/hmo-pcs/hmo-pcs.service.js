/* eslint-disable arrow-body-style */

import queryString from 'query-string';

import axiosClient from '../client/axios';
import { HMO_PCS_API_ROUTES } from './constants';

export class PcsAPIService {
  constructor() {
    this.client = axiosClient;
  }

  getHmoPcs = async ({ queryParams }) => {
    return this.client.get(`${HMO_PCS_API_ROUTES.BASE_PATH}?${queryString.stringify(queryParams)}`);
  };

  getHmoPcsById = async ({ queryParams }) => {
    return this.client.get(HMO_PCS_API_ROUTES.GET_HMO_PCS_BY_ID.replace(':id', queryParams.id));
  };

  createHmoPcs = async ({ body }) => {
    return this.client.post(HMO_PCS_API_ROUTES.BASE_PATH, body);
  };

  updateHmoPcs = async ({ body }) => {
    return this.client.patch(HMO_PCS_API_ROUTES.BASE_PATH, body);
  };

  deleteHmoPcs = async ({ queryParams }) => {
    return this.client.delete(
      `${HMO_PCS_API_ROUTES.BASE_PATH}?${queryString.stringify(queryParams)}`
    );
  };

   getPcsInsuranceId = async ({ queryParams }) => {
      return this.client.get(HMO_PCS_API_ROUTES.HMO_PCS_BY_INSURANCE_ID.replace(':id', queryParams.id));
    };
    
}
