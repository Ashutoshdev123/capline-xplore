/* eslint-disable arrow-body-style */

import qs from 'query-string';

import axiosClient from '../client/axios';
import { USER_API_ROUTES } from './constants';

export class UserAPIService {
  constructor() {
    this.client = axiosClient;
  }

  getSelfProfile = async () => {
    return this.client.get(USER_API_ROUTES.USER_SELF_PROFILE);
  };

  getAllUsers = async ({ body, queryParams }) => {
    return this.client.post(`${USER_API_ROUTES.BASE_PATH}?${qs.stringify(queryParams)}`, body);
  };

  updateUser = async ({ body }) => {
    return this.client.patch(USER_API_ROUTES.UPDATE_USER, body);
  };

  createUser = async ({ body }) => {
    return this.client.post(USER_API_ROUTES.PROFILE, body);
  };

  updatepassword = async ({ body }) => {
    return this.client.patch(USER_API_ROUTES.UPDATE_PASSWORD, body);
  };

  resetPassword = ({ body }) => {
    return this.client.patch(USER_API_ROUTES.RESET_PASSWORD, body);
  };
}
