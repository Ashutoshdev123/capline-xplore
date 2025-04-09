import { toast } from 'react-toastify';
import { all, put, takeEvery } from 'redux-saga/effects';

import { ServiceCodesAPIService } from 'src/services/service-codes/service-codes.service';

// eslint-disable-next-line import/no-cycle
import { doApiCall } from '../helper';
import { SERVICE_CODE_ACTIONS } from './action';

const serviceCodeService = new ServiceCodesAPIService();

export function* GET_SERVICE_CODES({ payload }) {
  const response = yield doApiCall(
    serviceCodeService.getServiceCodes,
    payload,
    SERVICE_CODE_ACTIONS.SET_STATE
  );
  if (response.success) {
    const {
      data: { serviceCodes, ...plan },
    } = response;
    yield put({
      type: SERVICE_CODE_ACTIONS.SET_STATE,
      payload: {
        serviceCodes,
        plan,
      },
    });
  }
}

export function* FLUSH_SERVICE_CODES({ payload }) {
  yield put({
    type: SERVICE_CODE_ACTIONS.SET_STATE,
    payload: {
      serviceCodes: [],
    },
  });
}

export function* CREATE_SERVICE_CODE({ payload }) {
  const response = yield doApiCall(
    serviceCodeService.CreateServiceCode,
    payload,
    SERVICE_CODE_ACTIONS.SET_STATE
  );
  if (response.success) {
    if (response.data && response.data.status === 'duplicate') {
      if (payload.onDuplicate) {
        yield payload.onDuplicate(response.data);
      } else {
        toast.error('Duplicate service code detected, but no handler defined.');
      }
    } else {
      toast.success('Service Code Created successfully');
      payload.onSuccess(response.data);
    }
  } else {
    payload.onFailure();
  }
}

export function* UPDATE_SERVICE_CODE({ payload }) {
  const response = yield doApiCall(
    serviceCodeService.UpdateServiceCode,
    payload,
    SERVICE_CODE_ACTIONS.SET_STATE
  );
  if (response.success) {
    toast.success('Service Code Updated successfully');
    payload.onSuccess();
  } else {
    payload.onFailure();
    toast.error('Unable to update the Service Code');
  }
}

export function* DELETE_SERVICE_CODE({ payload }) {
  const response = yield doApiCall(
    serviceCodeService.deleteServiceCode,
    payload,
    SERVICE_CODE_ACTIONS.SET_STATE
  );
  if (response.success) {
    toast.success('Service Code Deleted successfully');
    payload.onSuccess();
  } else {
    toast.error('Unable to delete the Service Code');
  }
}

export function* UPDATE_PAGINATION({ payload }) {
  yield put({
    type: SERVICE_CODE_ACTIONS.SET_STATE,
    payload: {
      pagination: {
        currentPage: payload.pagination.currentPage,
        perPage: payload.pagination.perPage,
        total: payload.pagination.total,
      },
    },
  });
}

export function* IMPORT_SERVICE_CODES({ payload }) {
  const response = yield doApiCall(
    serviceCodeService.importServiceCodes,
    payload,
    SERVICE_CODE_ACTIONS.SET_STATE
  );
  if (response.success) {
    const { data } = response;
    yield put({
      type: SERVICE_CODE_ACTIONS.SET_STATE,
      payload: {
        importPreview: data,
      },
    });
    payload.onSuccess();
  } else {
    payload.onFailure();
  }
}

export function* SERVICE_CODES_BULK_UPLOAD({ payload }) {
  const response = yield doApiCall(
    serviceCodeService.serviceCodesBulkUpload,
    payload,
    SERVICE_CODE_ACTIONS.SET_STATE
  );
  if (response.success) {
    toast.success('Data imported successfully');
    payload.onSuccess();
  } else {
    payload.onFailure();
  }
}

export function* DELETE_MANY_CODES({ payload }) {
    const response = yield doApiCall(
      serviceCodeService.deleteManyCodes,
      payload,
      SERVICE_CODE_ACTIONS.SET_STATE
    );
    if (response.success) {
      toast.success('Service Codes Deleted Successfully');
      if (payload.onSuccess) payload.onSuccess();
    } else {
      toast.error('Unable to delete the Service Codes');
      if (payload.onFailure) payload.onFailure(response);
    }
}

export function* serviceCodeSaga() {
  yield all([
    takeEvery(SERVICE_CODE_ACTIONS.GET_SERVICE_CODES, GET_SERVICE_CODES),
    takeEvery(SERVICE_CODE_ACTIONS.FLUSH_SERVICE_CODES, FLUSH_SERVICE_CODES),
    takeEvery(SERVICE_CODE_ACTIONS.CREATE_SERVICE_CODE, CREATE_SERVICE_CODE),
    takeEvery(SERVICE_CODE_ACTIONS.UPDATE_SERVICE_CODE, UPDATE_SERVICE_CODE),
    takeEvery(SERVICE_CODE_ACTIONS.DELETE_SERVICE_CODE, DELETE_SERVICE_CODE),
    takeEvery(SERVICE_CODE_ACTIONS.SERVICE_CODES_BULK_UPLOAD, SERVICE_CODES_BULK_UPLOAD),
    takeEvery(SERVICE_CODE_ACTIONS.IMPORT_SERVICE_CODES, IMPORT_SERVICE_CODES),
    takeEvery(SERVICE_CODE_ACTIONS.UPDATE_PAGINATION, UPDATE_PAGINATION),
    takeEvery(SERVICE_CODE_ACTIONS.DELETE_MANY_CODES, DELETE_MANY_CODES),
    
  ]);
}
