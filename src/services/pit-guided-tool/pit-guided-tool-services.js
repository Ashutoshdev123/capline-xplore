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
      `${PIT_GT_API_ROUTES.GET_RESPONSE_BY_SESSION}?${queryString.stringify(queryParams)}`
    );
  };

  //   // IV Team Section APIs
  //   createIvTeamSection = async (payload) => {
  //     return this.client.post(PIT_GT_API_ROUTES.IV_APPOINTMENT_DETAILS, payload);
  //   };

  //   getIvTeamDetails = async ({ queryParams }) => {
  //     return this.client.get(
  //       `${PIT_GT_API_ROUTES.IV_APPOINTMENT_DETAILS}?${queryString.stringify(queryParams)}`
  //     );
  //   };

  //   // PIT Team Section APIs

  //   createPitTeamSection = async (payload) => {
  //     return this.client.post(PIT_GT_API_ROUTES.PIT_APPOINTMENT_DETAILS, payload);
  //   };

  //   getPitTeamDetails = async ({ queryParams }) => {
  //     return this.client.get(
  //       `${PIT_GT_API_ROUTES.PIT_APPOINTMENT_DETAILS}?${queryString.stringify(queryParams)}`
  //     );
  //   };

  //   // Audit Team Section APIs
  //   createAuditTeamSection = async (payload) => {
  //     return this.client.post(PIT_GT_API_ROUTES.AUDIT_APPOINTMENT_DETAILS, payload);
  //   };

  //   getAuditTeamDetails = async ({ queryParams }) => {
  //     return this.client.get(
  //       `${PIT_GT_API_ROUTES.AUDIT_APPOINTMENT_DETAILS}?${queryString.stringify(queryParams)}`
  //     );
  //   };

  //   // Production Count APIs
  //   getIvUserProductionByOfficeAndDate = async ({ queryParams }) => {
  //     return this.client.get(
  //       `${PIT_GT_API_ROUTES.IV_TEAM_PRODUCTION}?${queryString.stringify(queryParams)}`
  //     );
  //   };
}
