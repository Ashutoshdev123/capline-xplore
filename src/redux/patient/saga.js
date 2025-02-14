/* eslint-disable import/no-unresolved */
import { all, put, takeEvery } from 'redux-saga/effects';

import { PatientAPIService } from 'src/services/patient/patient';

// eslint-disable-next-line import/no-cycle
import { doApiCall } from '../helper';
import { PATIENT_ACTIONS } from './action';

const patientService = new PatientAPIService();

export function* GET_PATIENT({ payload }) {
  const response = yield doApiCall(
    patientService.getPatientDetailsByES,
    payload,
    PATIENT_ACTIONS.SET_STATE
  );

  if (response.success) {
    const { data } = response;
    payload.onSuccess(data);

    yield put({
      type: PATIENT_ACTIONS.SET_STATE,
      payload: {
        patientData: { ...data },
      },
    });
  } else {
    payload.onFailuer();
  }
}

export function* GET_APPOINTMENT_DETAILS({ payload }) {
  yield put({
    type: PATIENT_ACTIONS.SET_STATE,
    payload: {
      appointments: [],
    },
  });
  const response = yield doApiCall(
    patientService.getAppointmentDetails,
    payload,
    PATIENT_ACTIONS.SET_STATE
  );

  if (response.success) {
    const { data } = response;
    yield put({
      type: PATIENT_ACTIONS.SET_STATE,
      payload: {
        appointments: data,
      },
    });
  }
}

export function* GET_TREATMENTPLAN_DETAILS({ payload }) {
  yield put({
    type: PATIENT_ACTIONS.SET_STATE,
    payload: {
      treatmentPlan: [],
    },
  });
  const response = yield doApiCall(
    patientService.getTreatmentPlanDetails,
    payload,
    PATIENT_ACTIONS.SET_STATE
  );

  if (response.success) {
    const { data } = response;
    yield put({
      type: PATIENT_ACTIONS.SET_STATE,
      payload: {
        treatmentPlan: data,
      },
    });
  }
}

export function* GET_PATIENT_BY_NAME({ payload }) {
  const response = yield doApiCall(
    patientService.getPatientDetailsByName,
    payload,
    PATIENT_ACTIONS.SET_STATE
  );

  if (response.success) {
    const { data } = response;

    yield put({
      type: PATIENT_ACTIONS.SET_STATE,
      payload: {
        data: [...data],
      },
    });
  }
}

export function* GET_OFFICES({ payload }) {
  const response = yield doApiCall(patientService.getAllOffice, payload, PATIENT_ACTIONS.SET_STATE);

  if (response.success) {
    const { data } = response;

    yield put({
      type: PATIENT_ACTIONS.SET_STATE,
      payload: {
        officeData: [...data],
      },
    });
  }
}

export function* CLEAR_PATIENT_SEARCH_DATA() {
  yield put({
    type: PATIENT_ACTIONS.SET_STATE,
    payload: {
      data: [],
    },
  });
}

export function* PATIENT_ACCESS_LOG({ payload }) {
  yield doApiCall(patientService.generatePatientAccessLog, payload, PATIENT_ACTIONS.SET_STATE);
}

export function* patientSaga() {
  yield all([
    takeEvery(PATIENT_ACTIONS.GET_PATIENT_DATA, GET_PATIENT),
    takeEvery(PATIENT_ACTIONS.GET_PATIENT_DATA_BY_NAME, GET_PATIENT_BY_NAME),
    takeEvery(PATIENT_ACTIONS.GET_OFFICES, GET_OFFICES),
    takeEvery(PATIENT_ACTIONS.CLEAR_PATIENT_SEARCH_DATA, CLEAR_PATIENT_SEARCH_DATA),
    takeEvery(PATIENT_ACTIONS.PATIENT_ACCESS_LOG, PATIENT_ACCESS_LOG),
    takeEvery(PATIENT_ACTIONS.GET_APPOINTMENT_DETAILS, GET_APPOINTMENT_DETAILS),
    takeEvery(PATIENT_ACTIONS.GET_TREATMENTPLAN_DETAILS, GET_TREATMENTPLAN_DETAILS),
  ]);
}
