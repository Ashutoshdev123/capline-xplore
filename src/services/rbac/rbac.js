/* eslint-disable arrow-body-style */

import qs from 'query-string';

import axiosClient from '../client/axios';
import { RBAC_API_ROUTES } from './constants';

export class RbacAPIService {
  constructor() {
    this.client = axiosClient;
  }

  getAvailableRoles = async ({ body, queryParams }) => {
    return this.client.get(`${RBAC_API_ROUTES.BASE_URL}?${qs.stringify(queryParams)}`, body);
  };

  getAllPermissions = async ({ queryParams }) => {
    return this.client.get(
      `${RBAC_API_ROUTES.PERMISSIONS_BASE_ROUTE}?${qs.stringify(queryParams)}`
    );
  };

  createPermission = async ({ body }) => {
    return this.client.post(RBAC_API_ROUTES.PERMISSIONS_BASE_ROUTE, body);
  };

  createRole = async ({ body }) => {
    return this.client.post(RBAC_API_ROUTES.BASE_URL, body);
  };

  getPermissionsByRoleId = async ({ queryParams }) => {
    return this.client.get(
      RBAC_API_ROUTES.PERMISSIONS_BY_ROLE_ID.replace(':id', queryParams.roleId)
    );
  };

  modifyMappings = async ({ body, queryParams }) => {
    return this.client.post(
      RBAC_API_ROUTES.MODIFY_MAPPINGS.replace(':id', queryParams.roleId),
      body
    );
  };

  getTeamPermissions = async ({ queryParams }) => {
    return this.client.get(`${RBAC_API_ROUTES.TEAM_PERMISSIONS}`, {
      params: queryParams,
    });
  };

  getTeamAvailablePermissions = async ({ queryParams }) => {
    return this.client.get(`${RBAC_API_ROUTES.TEAM_AVAILABLE_PERMISSIONS}`, {
      params: queryParams,
    });
  };

  modifyTeamMappings = async ({ body }) => {
    return this.client.post(RBAC_API_ROUTES.MODIFY_TEAM_MAPPINGS, body);
  };
}
