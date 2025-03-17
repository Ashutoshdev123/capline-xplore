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
    HmoserviceCodeService.getHmoServiceCodes,
    payload,
    HMO_SERVICE_CODE_ACTIONS.SET_STATE
  );  
  if (response.success) {
    const {data} = response;
    yield put({
      type: HMO_SERVICE_CODE_ACTIONS.SET_STATE,
      payload: {
        hmoserviceCodes: data.serviceCodes || [],
      },
    });
  }
}

export function* HMO_PCS_PATCH_CODE({ payload }) {
  const response = yield doApiCall(
    HmoserviceCodeService.updateServiceCode,
    payload,
    HMO_SERVICE_CODE_ACTIONS.SET_STATE
  );
  if (response.success) {
    toast.success('Service Code Updated successfully');
    payload.onSuccess();
  } else {
    payload.onFailure();
    toast.error('Unable to update the Service Code');
  }
}


export function* HMO_PCS_DELETE_CODE({ payload }) {
  const response = yield doApiCall(
    HmoserviceCodeService.deleteServiceCode,
    payload,
    HMO_SERVICE_CODE_ACTIONS.SET_STATE
  );
  if (response.success) {
    toast.success('Service Code Deleted successfully');
    payload.onSuccess();
  } else {
    toast.error('Unable to delete the Service Code');
  }
}


export function* IMPORT_HMO_SERVICE_CODES({ payload }) {
  const response = yield doApiCall(
    HmoserviceCodeService.importServiceCodes,
    payload,
    HMO_SERVICE_CODE_ACTIONS.SET_STATE
  );
  if (response.success) {
    const { data } = response;
    yield put({
      type: HMO_SERVICE_CODE_ACTIONS.SET_STATE,
      payload: {
        hmoimportPreview: data,
      },
    });
    payload.onSuccess();
  } else {
    payload.onFailure();
  }
}

export function* HMO_SERVICE_CODES_BULK_UPLOAD({ payload }) {
  const response = yield doApiCall(
    HmoserviceCodeService.serviceCodesBulkUpload,
    payload,
    HMO_SERVICE_CODE_ACTIONS.SET_STATE
  );
  if (response.success) {
    toast.success('Data imported successfully');
    payload.onSuccess();
  } else {
    payload.onFailure();
  }
}

export function* HMO_PCS_DELETE_MANY_CODE({ payload }) {
  const response = yield doApiCall(
    HmoserviceCodeService.deleteManyCodes,
    payload,
    HMO_SERVICE_CODE_ACTIONS.SET_STATE
  );
  if (response.success) {
    toast.success('Service Codes Deleted Successfully');
    if (payload.onSuccess) payload.onSuccess();
  } else {
    toast.error('Unable to delete the Service Codes');
    if (payload.onFailure) payload.onFailure(response);
  }
}

export function* HMO_FLUSH_SERVICE_CODES({ payload }) {
  yield put({
    type: HMO_SERVICE_CODE_ACTIONS.SET_STATE,
    payload: {
      hmoserviceCodes: [],
    },
  });
}

export function* hmoServiceCodeSaga() {
  yield all([
    takeEvery(HMO_SERVICE_CODE_ACTIONS.HMO_PCS_CREATE_CODE, HMO_PCS_CREATE_CODE),
    takeEvery(HMO_SERVICE_CODE_ACTIONS.HMO_PCS_GET_CODE, HMO_PCS_GET_CODE), 
    takeEvery(HMO_SERVICE_CODE_ACTIONS.HMO_PCS_DELETE_CODE, HMO_PCS_DELETE_CODE), 
    takeEvery(HMO_SERVICE_CODE_ACTIONS.HMO_PCS_DELETE_MANY_CODE, HMO_PCS_DELETE_MANY_CODE), 
    takeEvery(HMO_SERVICE_CODE_ACTIONS.IMPORT_HMO_SERVICE_CODES, IMPORT_HMO_SERVICE_CODES),
    takeEvery(HMO_SERVICE_CODE_ACTIONS.HMO_SERVICE_CODE_BULK_UPLOAD, HMO_SERVICE_CODES_BULK_UPLOAD),
    takeEvery(HMO_SERVICE_CODE_ACTIONS.HMO_PCS_PATCH_CODE, HMO_PCS_PATCH_CODE),
    takeEvery(HMO_SERVICE_CODE_ACTIONS.HMO_FLUSH_SERVICE_CODES, HMO_FLUSH_SERVICE_CODES),

  ]);
}
