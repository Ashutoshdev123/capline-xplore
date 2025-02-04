/* eslint-disable import/no-cycle */
/* eslint-disable perfectionist/sort-imports */
/* eslint-disable no-unused-vars */
import { all, put, call, takeEvery } from 'redux-saga/effects';

// eslint-disable-next-line import/no-cycle
import { HmoFormAPIService } from 'src/services/hmo-form/sheet';

import { HMO_FORM_ACTIONS } from './actions';
import { doApiCall } from '../helper';

const hmoFormService = new HmoFormAPIService();

export function* GET_HMO_INSURANCE_DATA({ payload }) {
  const response = yield doApiCall(
    hmoFormService.getHmoInsurancesData,
    payload,
    HMO_FORM_ACTIONS.SET_STATE
  );

  if (response.success) {
    const { data } = response;

    yield put({
      type: HMO_FORM_ACTIONS.SET_STATE,
      payload: { hmoInsuranceDropDownData: [...data] },
    });
  }
}

export function* GET_PCS_BY_INSURANCE_ID({ payload }) {
  const response = yield doApiCall(
    hmoFormService.getPcsByInsuranceId,
    payload,
    HMO_FORM_ACTIONS.SET_STATE
  );

  if (response.success) {
    const {
      data: { pcs = [] },
    } = response;

    yield put({
      type: HMO_FORM_ACTIONS.SET_STATE,
      payload: { pcsDropDownData: [...pcs] },
    });
  }
}

export function* EMPTY_OTHER_DATA() {
  yield put({
    type: HMO_FORM_ACTIONS.SET_STATE,
    payload: {
      otherDataByInsuranceNameData: {},
      insuranceDropDownData: {},
      coverageBookData: {},
    },
  });
}

export function* SAVE_HMO_FORM({ payload }) {
  const response = yield doApiCall(hmoFormService.saveHmoForm, payload, HMO_FORM_ACTIONS.SET_STATE);

  if (response.success) {
    payload.onSuccess(response);
    yield put({
      type: HMO_FORM_ACTIONS.SET_STATE,
      payload: { loading: false },
    });
  } else payload.onFailure();
}

export function* GET_HMO_FORM({ payload }) {
  const response = yield doApiCall(
    hmoFormService.getHmoIvById,
    payload,
    HMO_FORM_ACTIONS.SET_STATE
  );

  if (response.success) {
    const { meta } = response;

    // Check if meta is empty or has no meaningful data
    const hasData = meta && Object.keys(meta).length > 0;

    yield put({
      type: HMO_FORM_ACTIONS.SET_STATE,
      payload: {
        providerData: null,
        // If no data, set as empty array instead of array with undefined values
        hmoIvData: hasData
          ? [
              {
                patientId: meta.patientId,
                patientName: meta.patientName,
                patientDOB: meta.patientDOB,
                subscriberName: meta.subscriberName,
                subscriberDOB: meta.subscriberDOB,
                insuranceName: meta.insuranceName,
                memberId: meta.memberId,
                appointmentDate: '',
                assignedToOffice: meta.assignedToOffice,
                employerName: meta.employerName,
                groupNumber: meta.groupNumber,
                providerName: meta.providerName,
                providerNetwork: meta.providerNetwork,
                secondaryProviderName: meta.secondaryProviderName,
                secondaryProviderNetwork: meta.secondaryProviderNetwork,
                pcsName: meta.pcsName,
                coverageBook: meta.coverageBook,
                feeSchedule: meta.feeSchedule,
                source: meta.source,
                benefitsVerifiedBy: meta.benefitsVerifiedBy,
                verifiedOnDate: meta.verifiedOnDate,
                remarksForOffice: meta.remarksForOffice,
                status: meta.status,
                officeId: meta.officeId,
                hmoIvfId: meta.hmoIvfId,
              },
            ]
          : [],
        loading: false,
      },
    });
  } else {
    yield put({
      type: HMO_FORM_ACTIONS.SET_STATE,
      payload: {
        hmoIvData: [],
        loading: false,
      },
    });
  }
}

export function* GET_HMO_FORM_BY_PT_ID({ payload }) {
  const response = yield doApiCall(
    hmoFormService.getHmoIvByPtId,
    payload,
    HMO_FORM_ACTIONS.SET_STATE
  );

  if (response.success) {
    const { data = [], meta } = response;

    yield put({
      type: HMO_FORM_ACTIONS.SET_STATE,
      payload: {
        providerData: null,
        hmoIvData: data.map((item) => ({
          patientId: item.patientId,
          patientName: item.patientName,
          patientDOB: item.patientDOB,
          subscriberName: item.subscriberName,
          subscriberDOB: item.subscriberDOB,
          insuranceName: item.insuranceName,
          memberId: item.memberId,
          appointmentDate: '',
          assignedToOffice: item.assignedToOffice,
          employerName: item.employerName,
          groupNumber: item.groupNumber,
          providerName: item.providerName,
          providerNetwork: item.providerNetwork,
          secondaryProviderName: item.secondaryProviderName,
          secondaryProviderNetwork: item.secondaryProviderNetwork,
          pcsName: item.pcsName,
          coverageBook: item.coverageBook,
          feeSchedule: item.feeSchedule,
          source: item.source,
          benefitsVerifiedBy: item.benefitsVerifiedBy,
          verifiedOnDate: item.verifiedOnDate,
          remarksForOffice: item.remarksForOffice,
          status: item.status,
          officeId: item.officeId,
          hmoIvfId: item.hmoIvfId,
        })),
        pagination: meta?.pagination || {
          currentPage: 0,
          totalPages: 1,
          perPage: 1,
          total: 1,
        },
        loading: false,
      },
    });
  }
}
export function* RUN_RULE_ENGINE_BY_IVF_ID({ payload }) {
  try {
    const response = yield doApiCall(
      hmoFormService.runRuleEngineByIvfId,
      payload,
      HMO_FORM_ACTIONS.SET_STATE
    );
    console.log('API response received:', response);
    yield put({
      type: HMO_FORM_ACTIONS.SET_STATE,
      payload: {
        ruleEngineResults: response.success ? response.data : null,
      },
    });
  } catch (error) {
    yield put({
      type: HMO_FORM_ACTIONS.SET_STATE,
      payload: {
        ruleEngineResults: null,
      },
    });
  } finally {
    payload.cb();
  }
}

export function* RUN_RULE_ENGINE_BY_PT_ID({ payload }) {
  try {
    const response = yield doApiCall(
      hmoFormService.runRuleEngineByPtId,
      payload,
      HMO_FORM_ACTIONS.SET_STATE
    );

    if (response.success) {
      yield put({
        type: HMO_FORM_ACTIONS.SET_STATE,
        payload: {
          ruleEngineResults: response.success ? response.data : null,
        },
      });
    } else {
      yield put({
        type: HMO_FORM_ACTIONS.SET_STATE,
        payload: {
          ruleEngineResults: null,
        },
      });
    }
  } catch (error) {
    yield put({
      type: HMO_FORM_ACTIONS.SET_STATE,
      payload: {
        ruleEngineResults: null,
      },
    });
  } finally {
    payload.cb();
  }
}
export function* GET_PROVIDER_FROM_SHEET({ payload }) {
  try {
    const { officeId, appointmentDate } = payload;

    const response = yield doApiCall(
      hmoFormService.updateProviderName,
      payload,
      HMO_FORM_ACTIONS.SET_STATE
    );
    console.log('@@@@@@', response);
    if (response.success) {
      yield put({
        type: HMO_FORM_ACTIONS.SET_STATE,
        payload: {
          providerData: response.data,
        },
      });
    }
  } catch (error) {
    console.error('Error updating provider name:', error);
  }
}
export function* DOWNLOAD_PDF({ payload }) {
  try {
    // Direct API call for blob data instead of using doApiCall helper
    const response = yield call(hmoFormService.downloadPdf, { ivfId: payload.ivfId });

    // For blob response, we don't check for success property
    const blob = response;
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `HMO_Form_${payload.ivfId}.pdf`;
    document.body.appendChild(a);
    a.click();
    window.URL.revokeObjectURL(url);
    document.body.removeChild(a);

    if (payload.onSuccess) {
      payload.onSuccess();
    }
  } catch (error) {
    console.error('Error downloading PDF:', error);
    if (payload.onFailure) {
      payload.onFailure(error);
    }
  }
}
export function* hmoFormSaga() {
  yield all([
    takeEvery(HMO_FORM_ACTIONS.EMPTY_OTHER_DATA, EMPTY_OTHER_DATA),
    takeEvery(HMO_FORM_ACTIONS.GET_HMO_INSURANCE_DATA, GET_HMO_INSURANCE_DATA),
    takeEvery(HMO_FORM_ACTIONS.GET_PCS_BY_INSURANCE_ID, GET_PCS_BY_INSURANCE_ID),
    takeEvery(HMO_FORM_ACTIONS.SAVE_HMO_FORM, SAVE_HMO_FORM),
    takeEvery(HMO_FORM_ACTIONS.GET_HMO_FORM, GET_HMO_FORM),
    takeEvery(HMO_FORM_ACTIONS.GET_HMO_FORM_BY_PT_ID, GET_HMO_FORM_BY_PT_ID),
    takeEvery(HMO_FORM_ACTIONS.RUN_RULE_ENGINE_BY_IVF_ID, RUN_RULE_ENGINE_BY_IVF_ID),
    takeEvery(HMO_FORM_ACTIONS.RUN_RULE_ENGINE_BY_PT_ID, RUN_RULE_ENGINE_BY_PT_ID),
    takeEvery(HMO_FORM_ACTIONS.GET_PROVIDER_FROM_SHEET, GET_PROVIDER_FROM_SHEET),
    takeEvery(HMO_FORM_ACTIONS.DOWNLOAD_PDF, DOWNLOAD_PDF),
  ]);
}
