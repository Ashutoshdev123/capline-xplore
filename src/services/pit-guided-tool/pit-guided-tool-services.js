/* eslint-disable no-unused-vars */
/* eslint-disable arrow-body-style */

// eslint-disable-next-line unused-imports/no-unused-imports
import queryString from 'query-string';

import axiosClient from '../client/axios';
import { PIT_GT_API_ROUTES } from './constants';

export class PitGtAPIService {
  constructor() {
    this.client = axiosClient;
  }

  getAllSessions = async ({ queryParams }) => {
    return this.client.get(
      `${PIT_GT_API_ROUTES.GET_SESSION}?${queryString.stringify(queryParams)}`
    );
  };

  getAllResponsesBySession = async ({ queryParams }) => {
    return this.client.get(
      PIT_GT_API_ROUTES.GET_RESPONSE_BY_SESSION.replace(':id', queryParams.sessionId)
    );
  };

  createGtPatient = async (payload) => {
    return this.client.post(PIT_GT_API_ROUTES.GT_PATIENT, payload);
  };

  submitResponse = async (payload) => {
    return this.client.post(PIT_GT_API_ROUTES.SUBMIT_RESPONSE, payload);
  };

  createSession = async (payload) => {
    return this.client.post(PIT_GT_API_ROUTES.CREATE_SESSION, payload);
  };

  abortSession = async (payload) => {
    return this.client.post(PIT_GT_API_ROUTES.ABORT_SESSION, payload);
  };

  completeSession = async (payload) => {
    return this.client.post(PIT_GT_API_ROUTES.COMPLETE_SESSION, payload);
  };
}
