/* eslint-disable arrow-body-style */

import queryString from 'query-string';

import axiosClient from '../client/axios';
import { CREDENTIALING_API_ROUTES } from './constants';

export class CredentialingAPIService {
  constructor() {
    this.client = axiosClient;
  }

  getClients = async ({ queryParams }) => {
    return this.client.get(
      `${CREDENTIALING_API_ROUTES.BASE_PATH}?${queryString.stringify(queryParams)}`
    );
  };

  getClientById = async ({ queryParams }) => {
    return this.client.get(`${CREDENTIALING_API_ROUTES.BASE_PATH}/${queryParams.id}`);
  };

  createClient = async ({ body }) => {
    return this.client.post(CREDENTIALING_API_ROUTES.BASE_PATH, body);
  };

  updateClient = async ({ body }) => {
    return this.client.patch(CREDENTIALING_API_ROUTES.BASE_PATH, body);
  };

  deleteClient = async ({ queryParams }) => {
    return this.client.delete(`${CREDENTIALING_API_ROUTES.BASE_PATH}/${queryParams.id}`);
  };

  getAgentsList = async () => {
    return this.client.get(CREDENTIALING_API_ROUTES.LIST_AGENTS);
  };

  sendReports = async ({ body }) => {
    return this.client.post(CREDENTIALING_API_ROUTES.SEND_REPORT, body);
  };
}
