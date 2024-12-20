/* eslint-disable arrow-body-style */

import axiosClient from '../client/axios';
import { ANALYTIC_API_ROUTES } from './constants';


export class AnalyticsAPIService {
    constructor() {
      this.client = axiosClient;
    }

    getanalytics = async () => {
        return this.client.get(ANALYTIC_API_ROUTES.BASE_URL);
    };

}