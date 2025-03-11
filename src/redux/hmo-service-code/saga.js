import { toast } from 'react-toastify';
import { all, put, takeEvery } from 'redux-saga/effects';

import { HmoServiceCodesAPIService } from 'src/services/hmo-service-code/service-codes.service'; 

// eslint-disable-next-line import/no-cycle
import { doApiCall } from '../helper';
import { HMO_SERVICE_CODE_ACTIONS } from './action';

const HmoserviceCodeService = new HmoServiceCodesAPIService();

export function* HMO_PCS_CREATE_CODE({ payload }) {
  const response = yield doApiCall(
    HmoserviceCodeService.CreateServiceCode,
    payload,
    HMO_SERVICE_CODE_ACTIONS.SET_STATE
  );
  if (response.success) {
    toast.success('Service Code Created successfully');
    payload.onSuccess();
  } else {
    payload.onFailure();
  }
}

export function* HMO_PCS_GET_CODE({ payload }) {
  const response = yield doApiCall(
    HmoserviceCodeService.getServiceCodes,
    payload,
    HMO_SERVICE_CODE_ACTIONS.SET_STATE
  );
  if (response.success) {
    const {
      data: { data, ...pcs },
    } = response;
    yield put({
      type: HMO_SERVICE_CODE_ACTIONS.SET_STATE,
      payload: {
        serviceCodes: data, // Make sure this maps to what your component expects
        pcs,
      },
    });
  }
}



export function* hmoServiceCodeSaga() {
  yield all([
    takeEvery(HMO_SERVICE_CODE_ACTIONS.HMO_PCS_CREATE_CODE, HMO_PCS_CREATE_CODE),
    takeEvery(HMO_SERVICE_CODE_ACTIONS.HMO_PCS_GET_CODE, HMO_PCS_GET_CODE), // Add this line

  ]);
}
