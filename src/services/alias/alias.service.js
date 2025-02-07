// src/services/alias/alias.js
import qs from 'query-string';

import axiosClient from '../client/axios';
import { ALIAS_API_ROUTES } from './constants';

export class AliasAPIService {
  constructor() {
    this.client = axiosClient;
  }

  getAllAliases = async ({ queryParams }) =>
    this.client.get(`${ALIAS_API_ROUTES.BASE_PATH}?${qs.stringify(queryParams)}`);

  createAlias = async ({ body }) => this.client.post(ALIAS_API_ROUTES.BASE_PATH, body);

  updateAlias = async ({ body }) => this.client.patch(ALIAS_API_ROUTES.BASE_PATH, body);

  deleteAlias = async ({ queryParams }) =>
    this.client.delete(`${ALIAS_API_ROUTES.BASE_PATH}/${queryParams.id}`);

  assignAlias = async ({ body }) => this.client.post(ALIAS_API_ROUTES.ASSIGN_ALIAS, body);

  getAliasByUserId = async ({ queryParams }) =>
    this.client.get(ALIAS_API_ROUTES.GET_ALIAS_BY_USER_ID.replace(':id', queryParams.userId));

  assignPermissionToAlias = async ({ body }) =>
    this.client.post(ALIAS_API_ROUTES.ASSIGN_PERMISSION_TO_ALIAS, body);

  getAliasPermissions = async ({ queryParams }) =>
    this.client.get(ALIAS_API_ROUTES.GET_ALIAS_PERMISSIONS.replace(':id', queryParams.aliasId));
}
