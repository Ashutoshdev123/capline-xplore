import { toast } from 'react-toastify';
import { all, put, takeEvery } from 'redux-saga/effects';

import { PatientAPIService } from 'src/services/patient/patient';

// eslint-disable-next-line import/no-cycle
import { doApiCall } from '../helper';
import { PATIENT_ACTIONS } from './action';

const patientService = new PatientAPIService();

export function* GET_PATIENT({ payload }) {
  const response = yield doApiCall(patientService.getPatientData, payload, PATIENT_ACTIONS.SET_STATE);

  if (response.success) {
    console.log("### Inside IF")
    const {
      data
    } = response;

    yield put({
      type: PATIENT_ACTIONS.SET_STATE,
      payload: {
        patientData: {...data},
      },
    });
  }else{
    console.log("### Inside ELse")
    toast.warning("Patient Not found", {
      position: 'top-right',
      autoClose: '5000',
      hideProgressBar: true,
      closeButton: true,
      closeOnClick: true,
      draggable: false,
      progress: undefined,
      theme: 'colored',
    });
  }
}

export function* patientSaga() {
  yield all([
    takeEvery(PATIENT_ACTIONS.GET_PATIENT_DATA, GET_PATIENT),
  ]);
}
