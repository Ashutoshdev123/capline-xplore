/* eslint-disable arrow-body-style */
import qs from 'query-string';

import axiosClient from '../client/axios';
import { PATIENT_API_ROUTES } from './constants';

export class PatientAPIService {
  constructor() {
    this.client = axiosClient;
  }

  getPatientData = async ({ queryParams }) => {
    return this.client.get(`${PATIENT_API_ROUTES.PATIENT_GET_DATA}?${qs.stringify(queryParams)}`);
  };
}
