/* eslint-disable arrow-body-style */
import qs from 'query-string';

import axiosClient from '../client/axios';
import { PATIENT_API_ROUTES } from './constants';

export class PatientAPIService {
  constructor() {
    this.client = axiosClient;
  }

  getAllOffice = async ({ queryParams }) => {
    return this.client.get(`${PATIENT_API_ROUTES.GET_OFFICES}?${qs.stringify(queryParams)}`);
  };

  getPatientDetailsByES = async ({ queryParams }) => {
    return this.client.get(`${PATIENT_API_ROUTES.PATIENT_GET_DATA}?${qs.stringify(queryParams)}`);
  };

  getPatientDetailsByName = async ({ queryParams }) => {
    return this.client.get(
      `${PATIENT_API_ROUTES.PATIENT_GET_DATA_BY_NAME}?${qs.stringify(queryParams)}`
    );
  };

  generatePatientAccessLog = async (payload) => {
    return this.client.post(PATIENT_API_ROUTES.PATIENT_ACCESS_LOG, payload);
  };

  getAppointmentDetails = async ({ queryParams }) => {
    return this.client.get(
      `${PATIENT_API_ROUTES.APPOINTMENT_DETAILS}?${qs.stringify(queryParams)}`
    );
  };

  getTreatmentPlanDetails = async ({ queryParams }) => {
    return this.client.get(
      `${PATIENT_API_ROUTES.TREATMENTPLAN_DETAILS}?${qs.stringify(queryParams)}`
    );
  };
}
