/* eslint-disable arrow-body-style */

import queryString from 'query-string';

import axiosClient from '../client/axios';
import { TEAM_API_ROUTES } from './constants';

export class TeamAPIService {
  constructor() {
    this.client = axiosClient;
  }

  getTeams = async ({ queryParams }) => {
    return this.client.get(`${TEAM_API_ROUTES.BASE_PATH}?${queryString.stringify(queryParams)}`);
  };

  createTeam = async ({ body }) => {
    return this.client.post(TEAM_API_ROUTES.BASE_PATH, body);
  };

  updateTeam = async ({ body }) => {
    return this.client.patch(TEAM_API_ROUTES.BASE_PATH, body);
  };

  deleteTeam = async ({ queryParams }) => {
    return this.client.delete(`${TEAM_API_ROUTES.BASE_PATH}?${queryString.stringify(queryParams)}`);
  };
}
