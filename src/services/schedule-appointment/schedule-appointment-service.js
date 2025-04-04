/* eslint-disable no-unused-vars */
/* eslint-disable arrow-body-style */

// eslint-disable-next-line unused-imports/no-unused-imports
import queryString from 'query-string';

import axiosClient from '../client/axios';
import { SCHEDULE_APPOINTMENT_API_ROUTES } from './constants';

export class ScheduleAppointmentAPIService {
  constructor() {
    this.client = axiosClient;
  }
  // Appointment Section APIs

  getAppointment = async ({ queryParams }) => {
    return this.client.get(
      `${SCHEDULE_APPOINTMENT_API_ROUTES.BASE_PATH}?${queryString.stringify(queryParams)}`
    );
  };

  getAppointmentByOfficeAndDate = async ({ queryParams }) => {
    return this.client.get(
      `${SCHEDULE_APPOINTMENT_API_ROUTES.APPOINTMENT_BY_OFFICE_AND_DATE}?${queryString.stringify(queryParams)}`
    );
  };

  // IV Team Section APIs
  createIvTeamSection = async (payload) => {
    return this.client.post(SCHEDULE_APPOINTMENT_API_ROUTES.IV_APPOINTMENT_DETAILS, payload);
  };

  getIvTeamDetails = async ({ queryParams }) => {
    return this.client.get(
      `${SCHEDULE_APPOINTMENT_API_ROUTES.IV_APPOINTMENT_DETAILS}?${queryString.stringify(queryParams)}`
    );
  };

  // PIT Team Section APIs

  createPitTeamSection = async (payload) => {
    return this.client.post(SCHEDULE_APPOINTMENT_API_ROUTES.PIT_APPOINTMENT_DETAILS, payload);
  };

  getPitTeamDetails = async ({ queryParams }) => {
    return this.client.get(
      `${SCHEDULE_APPOINTMENT_API_ROUTES.PIT_APPOINTMENT_DETAILS}?${queryString.stringify(queryParams)}`
    );
  };

  // Audit Team Section APIs
  createAuditTeamSection = async (payload) => {
    return this.client.post(SCHEDULE_APPOINTMENT_API_ROUTES.AUDIT_APPOINTMENT_DETAILS, payload);
  };

  getAuditTeamDetails = async ({ queryParams }) => {
    return this.client.get(
      `${SCHEDULE_APPOINTMENT_API_ROUTES.AUDIT_APPOINTMENT_DETAILS}?${queryString.stringify(queryParams)}`
    );
  };

  // Production Count APIs
  getIvUserProductionByOfficeAndDate = async ({ queryParams }) => {
    return this.client.get(
      `${SCHEDULE_APPOINTMENT_API_ROUTES.IV_TEAM_PRODUCTION}?${queryString.stringify(queryParams)}`
    );
  };
}
