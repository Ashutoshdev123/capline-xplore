/* eslint-disable arrow-body-style */

import queryString from 'query-string';

import axiosClient from '../client/axios';
import { EV_API_ROUTES } from './constants';

export class EvAPIService {
  constructor() {
    this.client = axiosClient;
  }

  getClients = async ({ queryParams }) => {
    return this.client.get(`${EV_API_ROUTES.BASE_PATH}?${queryString.stringify(queryParams)}`);
  };

  getClientById = async ({ queryParams }) => {
    return this.client.get(`${EV_API_ROUTES.BASE_PATH}/${queryParams.id}`);
  };

  createClient = async ({ body }) => {
    return this.client.post(EV_API_ROUTES.BASE_PATH, body);
  };

  updateClient = async ({ body }) => {
    return this.client.patch(EV_API_ROUTES.BASE_PATH, body);
  };

  deleteClient = async ({ queryParams }) => {
    return this.client.delete(`${EV_API_ROUTES.BASE_PATH}?${queryString.stringify(queryParams)}`);
  };
}
