import { all, put, takeEvery } from 'redux-saga/effects';

import { HmoServiceCodesAPIService } from 'src/services/hmo-service-code/service-codes.service'; 

// eslint-disable-next-line import/no-cycle
import { doApiCall } from '../helper';
import { HMO_SERVICE_CODE_ACTIONS } from './action';

const HmoserviceCodeService = new HmoServiceCodesAPIService();

export function* GET_SERVICE_CODES({ payload }) {
  const response = yield doApiCall(
    HmoserviceCodeService.getServiceCodes,
    payload,
    HMO_SERVICE_CODE_ACTIONS.SET_STATE
  );
  if (response.success) {
    const {
      data: { serviceCodes, ...plan },
    } = response;
    yield put({
      type: HMO_SERVICE_CODE_ACTIONS.SET_STATE,
      payload: {
        serviceCodes,
        plan,
      },
    });
  }
}



export function* hmoServiceCodeSaga() {
  yield all([
    takeEvery(HMO_SERVICE_CODE_ACTIONS.GET_SERVICE_CODES, GET_SERVICE_CODES),
    
  ]);
}
