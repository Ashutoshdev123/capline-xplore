/* eslint-disable arrow-body-style */
import * as qs from 'query-string';

import axiosClient from '../client/axios';
import { USER_API_ROUTES } from './constants';

export class UserAPIService {
  constructor() {
    this.client = axiosClient;
  }

  getUser = async ({ queryParams }) => {
    return this.client.get(`${USER_API_ROUTES.GET_USER}?${qs.stringify(queryParams)}`);
  };

  getUserProfile = async ({ queryParams }) => {
    return this.client.get(`${USER_API_ROUTES.GET_USER}?${qs.stringify(queryParams)}`);
  };

  getUserById = async ({ queryParams, path }) => {
    return this.client.get(
      `${USER_API_ROUTES.ADMIN_GET_USER_PROFILE.replace(':userId', path.userId)}?${qs.stringify(
        queryParams
      )}`
    );
  };

  createUser = async ({ body }) => {
    return this.client.post(USER_API_ROUTES.ADMIN_CREATE_PROFILE, body);
  };

  updateUser = async ({ body }) => {
    return this.client.patch(USER_API_ROUTES.ADMIN_UPDATE_USER_PROFILE, body);
  };

  getSelfProfile = async () => {
    return this.client.get(USER_API_ROUTES.ADMIN_SELF_PROFILE);
  };
}
