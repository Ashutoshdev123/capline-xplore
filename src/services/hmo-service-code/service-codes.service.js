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


}
