import { toast } from 'react-toastify';
import { all, put, takeEvery } from 'redux-saga/effects';

import { HmoInsuranceAPIService } from 'src/services/hmo-insurance/hmo-insurance.service';

// eslint-disable-next-line import/no-cycle
import { doApiCall } from '../helper';
import { HMO_INSURANCE_ACTIONS } from './action';

const hmoInsuranceService = new HmoInsuranceAPIService();

export function* GET_ALL_HMO_INSURANCES({ payload }) {
  const response = yield doApiCall(
    hmoInsuranceService.getHmoInsurances,
    payload,
    HMO_INSURANCE_ACTIONS.SET_STATE
  );
  if (response.success) {
    const {
      data,
      meta: { pagination },
    } = response;
    yield put({
      type: HMO_INSURANCE_ACTIONS.SET_STATE,
      payload: {
        hmoInsurances: data,
        pagination,
      },
    });
  }
}

export function* GET_HMO_INSURANCE_BY_ID({ payload }) {
  const response = yield doApiCall(
    hmoInsuranceService.getHmoInsuranceById,
    payload,
    HMO_INSURANCE_ACTIONS.SET_STATE
  );
  if (response.success) {
    const { data } = response;
    yield put({
      type: HMO_INSURANCE_ACTIONS.SET_STATE,
      payload: {
        hmoInsurance: data,
      },
    });
  }
}

export function* CREATE_HMO_INSURANCE({ payload }) {
  const response = yield doApiCall(
    hmoInsuranceService.createHmoInsurance,
    payload,
    HMO_INSURANCE_ACTIONS.SET_STATE
  );
  if (response.success) {
    toast.success('Insurance Created successfully');
    payload.onSuccess();
  } else {
    payload.onFailure();
  }
}

export function* UPDATE_HMO_INSURANCE({ payload }) {
  const response = yield doApiCall(
    hmoInsuranceService.updateHmoInsurance,
    payload,
    HMO_INSURANCE_ACTIONS.SET_STATE
  );
  if (response.success) {
    toast.success('Insurance Updated successfully');
    payload.onSuccess();
  } else {
    payload.onFailure();
    toast.error('Unable to update the Insurance');
  }
}

export function* DELETE_HMO_INSURANCE({ payload }) {
  const response = yield doApiCall(
    hmoInsuranceService.deleteHmoInsurance,
    payload,
    HMO_INSURANCE_ACTIONS.SET_STATE
  );
  if (response.success) {
    toast.success('Insurance Deleted successfully');
    payload.onSuccess();
  } else {
    toast.error('Unable to delete the Insurance');
  }
}

export function* UPDATE_PAGINATION({ payload }) {
  yield put({
    type: HMO_INSURANCE_ACTIONS.SET_STATE,
    payload: {
      pagination: {
        currentPage: payload.pagination.currentPage,
        perPage: payload.pagination.perPage,
        total: payload.pagination.total,
      },
    },
  });
}

export function* hmoInsuranceSaga() {
  yield all([
    takeEvery(HMO_INSURANCE_ACTIONS.GET_ALL_HMO_INSURANCES, GET_ALL_HMO_INSURANCES),
    takeEvery(HMO_INSURANCE_ACTIONS.GET_HMO_INSURANCE_BY_ID, GET_HMO_INSURANCE_BY_ID),
    takeEvery(HMO_INSURANCE_ACTIONS.CREATE_HMO_INSURANCE, CREATE_HMO_INSURANCE),
    takeEvery(HMO_INSURANCE_ACTIONS.UPDATE_HMO_INSURANCE, UPDATE_HMO_INSURANCE),
    takeEvery(HMO_INSURANCE_ACTIONS.DELETE_HMO_INSURANCE, DELETE_HMO_INSURANCE),
    takeEvery(HMO_INSURANCE_ACTIONS.UPDATE_PAGINATION, UPDATE_PAGINATION),
  ]);
}
