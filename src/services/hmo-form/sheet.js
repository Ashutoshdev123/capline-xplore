import qs from 'query-string';

import axiosClient from '../client/axios';
import { HMO_FORM_API_ROUTES } from './constants';

export class HmoFormAPIService {
  constructor() {
    this.client = axiosClient;
  }

  getHmoInsurancesData = async () =>
    this.client.get(`${HMO_FORM_API_ROUTES.GET_HMO_INSURANCE_DATA}`);

  getPcsByInsuranceId = async ({ queryParams }) =>
    this.client.get(
      `${HMO_FORM_API_ROUTES.GET_PCS_BY_INSURANCE_ID}`.replace(':id', queryParams.id)
    );

  getHmoIvById = async ({ queryParams }) =>
    this.client.get(`${HMO_FORM_API_ROUTES.GET_HMO_FORM}`.replace(':id', queryParams.id));

  getHmoIvByPtId = async ({ queryParams }) =>
    this.client.get(`${HMO_FORM_API_ROUTES.GET_HMO_FORM_BY_PT_ID}?${qs.stringify(queryParams)}`);

  runRuleEngineByIvfId = async ({ queryParams }) =>
    this.client.get(
      `${HMO_FORM_API_ROUTES.RUN_RULE_ENGINE_BY_IVF_ID}`.replace(':id', queryParams.id)
    );

  runRuleEngineByPtId = async ({ queryParams }) =>
    this.client.get(`${HMO_FORM_API_ROUTES.RUN_RULE_ENGINE_BY_PT_ID}?${qs.stringify(queryParams)}`);

  saveHmoForm = async ({ data }) => this.client.post(`${HMO_FORM_API_ROUTES.SAVE_HMO_FORM}`, data);

  updateProviderName = async ({ officeId, appointmentDate }) =>
    this.client.post(`${HMO_FORM_API_ROUTES.GET_PROVIDER_FROM_SHEET}`, {
      officeId,
      appointmentDate,
    });

  downloadPdf = async ({ ivfId }) => {
    const response = await this.client.get(
      `${HMO_FORM_API_ROUTES.DOWNLOAD_PDF}`.replace(':id', ivfId),
      {
        responseType: 'blob', // Important for PDF download
        headers: {
          'Content-Type': 'application/pdf',
          Accept: 'application/pdf',
        },
      }
    );
    return response.data;
  };
}
