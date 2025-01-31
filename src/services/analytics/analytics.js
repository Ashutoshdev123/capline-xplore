/* eslint-disable arrow-body-style */

import axiosClient from '../client/axios';
import { ANALYTIC_API_ROUTES } from './constants';


export class AnalyticsAPIService {
    constructor() {
      this.client = axiosClient;
    }

    getAnalytics = async () => {
        return this.client.get(ANALYTIC_API_ROUTES.BASE_URL);
    };

    getDailyDetailedAnalytics = async () => {
      return this.client.get(ANALYTIC_API_ROUTES.DAILY_DETAILED_ANALYTICS);
  };

    getTopWords = async () => {
      return this.client.get(ANALYTIC_API_ROUTES.TOP_WORDS);
  };

    getPeriodComparison = async () => {
      return this.client.get(ANALYTIC_API_ROUTES.PERIOD_COMPARISON);
  };
}