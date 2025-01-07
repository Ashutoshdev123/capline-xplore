/* eslint-disable arrow-body-style */

import queryString from 'query-string';

import axiosClient from '../client/axios';
import { INSURANCE_API_ROUTES } from './constants';

export class InsuranceAPIService {
  constructor() {
    this.client = axiosClient;
  }

  getInsurances = async ({ queryParams }) => {
    return this.client.get(
      `${INSURANCE_API_ROUTES.BASE_PATH}?${queryString.stringify(queryParams)}`
    );
  };

  getInsuranceById = async ({ queryParams }) => {
    return this.client.get(`${INSURANCE_API_ROUTES.BASE_PATH}/${queryParams.id}`);
  };

  createInsurance = async ({ body }) => {
    return this.client.post(INSURANCE_API_ROUTES.BASE_PATH, body);
  };

  updateInsurance = async ({ body }) => {
    return this.client.patch(INSURANCE_API_ROUTES.BASE_PATH, body);
  };

  deleteInsurance = async ({ queryParams }) => {
    return this.client.delete(
      `${INSURANCE_API_ROUTES.BASE_PATH}?${queryString.stringify(queryParams)}`
    );
  };
}
