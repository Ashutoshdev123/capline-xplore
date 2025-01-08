/* eslint-disable arrow-body-style */

import queryString from 'query-string';

import axiosClient from '../client/axios';
import { PLAN_API_ROUTES } from './constants';

export class PlanAPIService {
  constructor() {
    this.client = axiosClient;
  }

  getPlans = async ({ queryParams }) => {
    return this.client.get(`${PLAN_API_ROUTES.BASE_PATH}?${queryString.stringify(queryParams)}`);
  };

  getPlanById = async ({ queryParams }) => {
    return this.client.get(PLAN_API_ROUTES.PLAN_BY_ID.replace(':id', queryParams.id));
  };

  getPlanInsuranceId = async ({ queryParams }) => {
    return this.client.get(PLAN_API_ROUTES.PLAN_BY_INSURANCE_ID.replace(':id', queryParams.id));
  };

  createPlan = async ({ body }) => {
    return this.client.post(PLAN_API_ROUTES.BASE_PATH, body);
  };

  updatePlan = async ({ body }) => {
    return this.client.patch(PLAN_API_ROUTES.BASE_PATH, body);
  };

  deletePlan = async ({ body }) => {
    return this.client.delete(PLAN_API_ROUTES.BASE_PATH, body);
  };
}
