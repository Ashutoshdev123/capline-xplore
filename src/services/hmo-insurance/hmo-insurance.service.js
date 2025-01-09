/* eslint-disable arrow-body-style */

import queryString from 'query-string';

import axiosClient from '../client/axios';
import { HMO_INSURANCE_API_ROUTES } from './constants';

export class HmoInsuranceAPIService {
  constructor() {
    this.client = axiosClient;
  }

  getHmoInsurances = async ({ queryParams }) => {
    return this.client.get(
      `${HMO_INSURANCE_API_ROUTES.BASE_PATH}?${queryString.stringify(queryParams)}`
    );
  };

  getHmoInsuranceById = async ({ queryParams }) => {
    return this.client.get(
      HMO_INSURANCE_API_ROUTES.GET_INSURANCE_BY_ID.replace(':id', queryParams.id)
    );
  };

  createHmoInsurance = async ({ body }) => {
    return this.client.post(HMO_INSURANCE_API_ROUTES.BASE_PATH, body);
  };

  updateHmoInsurance = async ({ body }) => {
    return this.client.patch(HMO_INSURANCE_API_ROUTES.BASE_PATH, body);
  };

  deleteHmoInsurance = async ({ queryParams }) => {
    return this.client.delete(
      `${HMO_INSURANCE_API_ROUTES.BASE_PATH}?${queryString.stringify(queryParams)}`
    );
  };
}
