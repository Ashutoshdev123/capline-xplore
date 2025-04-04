import { toast } from 'react-toastify';
import { all, put, takeEvery } from 'redux-saga/effects';

import { InsuranceAPIService } from 'src/services/insurance/insurance.service';

// eslint-disable-next-line import/no-cycle
import { doApiCall } from '../helper';
import { INSURANCE_ACTIONS } from './action';

const evService = new InsuranceAPIService();

export function* GET_ALL_INSURANCES({ payload }) {
  const response = yield doApiCall(evService.getInsurances, payload, INSURANCE_ACTIONS.SET_STATE);
  if (response.success) {
    const {
      data,
      meta: { pagination },
    } = response;
    yield put({
      type: INSURANCE_ACTIONS.SET_STATE,
      payload: {
        insurances: data,
        pagination,
      },
    });
  }
}

export function* GET_INSURANCE_BY_ID({ payload }) {
  const response = yield doApiCall(
    evService.getInsuranceById,
    payload,
    INSURANCE_ACTIONS.SET_STATE
  );
  if (response.success) {
    const { data } = response;
    yield put({
      type: INSURANCE_ACTIONS.SET_STATE,
      payload: {
        insurance: data,
      },
    });
  }
}

export function* CREATE_INSURANCE({ payload }) {
  const response = yield doApiCall(evService.createInsurance, payload, INSURANCE_ACTIONS.SET_STATE);
  if (response.success) {
    if (response.data && response.data.status === 'duplicate') {
      if (payload.onDuplicate) {
        yield payload.onDuplicate(response.data);
      } else {
        toast.error('Duplicate insurance detected, but no handler defined.');
      }
    } else {
      toast.success('Insurance Created successfully');
      payload.onSuccess(response.data);
    }
  } else {
    payload.onFailure();
  }
}

export function* UPDATE_INSURANCE({ payload }) {
  const response = yield doApiCall(evService.updateInsurance, payload, INSURANCE_ACTIONS.SET_STATE);
  if (response.success) {
    toast.success('Insurance Updated successfully');
    payload.onSuccess();
  } else {
    payload.onFailure();
    toast.error('Unable to update the Insurance');
  }
}

export function* DELETE_INSURANCE({ payload }) {
  const response = yield doApiCall(evService.deleteInsurance, payload, INSURANCE_ACTIONS.SET_STATE);
  if (response.success) {
    toast.success('Insurance Deleted successfully');
    payload.onSuccess();
  } else {
    toast.error('Unable to delete the Insurance');
  }
}

export function* UPDATE_PAGINATION({ payload }) {
  yield put({
    type: INSURANCE_ACTIONS.SET_STATE,
    payload: {
      pagination: {
        currentPage: payload.pagination.currentPage,
        perPage: payload.pagination.perPage,
        total: payload.pagination.total,
      },
    },
  });
}

export function* insuranceSaga() {
  yield all([
    takeEvery(INSURANCE_ACTIONS.GET_ALL_INSURANCES, GET_ALL_INSURANCES),
    takeEvery(INSURANCE_ACTIONS.GET_INSURANCE_BY_ID, GET_INSURANCE_BY_ID),
    takeEvery(INSURANCE_ACTIONS.CREATE_INSURANCE, CREATE_INSURANCE),
    takeEvery(INSURANCE_ACTIONS.UPDATE_INSURANCE, UPDATE_INSURANCE),
    takeEvery(INSURANCE_ACTIONS.DELETE_INSURANCE, DELETE_INSURANCE),
    takeEvery(INSURANCE_ACTIONS.UPDATE_PAGINATION, UPDATE_PAGINATION),
  ]);
}
