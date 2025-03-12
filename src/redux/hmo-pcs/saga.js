import { toast } from 'react-toastify';
import { all, put, takeEvery } from 'redux-saga/effects';

import { PcsAPIService } from 'src/services/hmo-pcs/hmo-pcs.service';

// eslint-disable-next-line import/no-cycle
import { doApiCall } from '../helper';
import { HMO_PCS_ACTIONS } from './action';

const hmoPcsService = new PcsAPIService();

export function* GET_ALL_HMO_PCS({ payload }) {
  const response = yield doApiCall(hmoPcsService.getHmoPcs, payload, HMO_PCS_ACTIONS.SET_STATE);
  if (response.success) {
    const {
      data,
      meta: { pagination },
    } = response;
    yield put({
      type: HMO_PCS_ACTIONS.SET_STATE,
      payload: {
        hmoPcsList: data,
        pagination,
      },
    });
  }
}

export function* GET_HMO_PCS_BY_ID({ payload }) {
  const response = yield doApiCall(hmoPcsService.getHmoPcsById, payload, HMO_PCS_ACTIONS.SET_STATE);
  if (response.success) {
    const { data } = response;
    yield put({
      type: HMO_PCS_ACTIONS.SET_STATE,
      payload: {
        hmoPcs: data,
      },
    });
  }
}

export function* CREATE_HMO_PCS({ payload }) {
  const response = yield doApiCall(hmoPcsService.createHmoPcs, payload, HMO_PCS_ACTIONS.SET_STATE);
  if (response.success) {
    toast.success('Pcs Created successfully');
    payload.onSuccess();
  } else {
    payload.onFailure();
  }
}

export function* UPDATE_HMO_PCS({ payload }) {
  const response = yield doApiCall(hmoPcsService.updateHmoPcs, payload, HMO_PCS_ACTIONS.SET_STATE);
  if (response.success) {
    toast.success('Pcs Updated successfully');
    payload.onSuccess();
  } else {
    payload.onFailure();
    toast.error('Unable to update the Pcs');
  }
}

export function* DELETE_HMO_PCS({ payload }) {
  const response = yield doApiCall(
    hmoPcsService.deleteHmoInsurance,
    payload,
    HMO_PCS_ACTIONS.SET_STATE
  );
  if (response.success) {
    toast.success('Pcs Deleted successfully');
    payload.onSuccess();
  } else {
    toast.error('Unable to delete the Pcs');
  }
}

export function* UPDATE_PAGINATION({ payload }) {
  yield put({
    type: HMO_PCS_ACTIONS.SET_STATE,
    payload: {
      pagination: {
        currentPage: payload.pagination.currentPage,
        perPage: payload.pagination.perPage,
        total: payload.pagination.total,
      },
    },
  });
}

export function* GET_PCS_BY_INSURANCE_ID({ payload }) {
  const response = yield doApiCall(hmoPcsService.getPcsInsuranceId, payload, HMO_PCS_ACTIONS.SET_STATE);
  if (response.success) {
    const { data } = response;
    const hmoPcsList = data.pcs || [];
    yield put({
      type: HMO_PCS_ACTIONS.SET_STATE,
      payload: {
        hmoPcsList,
      },
    });
  }
}

export function* hmoPcsSaga() {
  yield all([
    takeEvery(HMO_PCS_ACTIONS.GET_ALL_HMO_PCS, GET_ALL_HMO_PCS),
    takeEvery(HMO_PCS_ACTIONS.GET_HMO_PCS_BY_ID, GET_HMO_PCS_BY_ID),
    takeEvery(HMO_PCS_ACTIONS.CREATE_HMO_PCS, CREATE_HMO_PCS),
    takeEvery(HMO_PCS_ACTIONS.UPDATE_HMO_PCS, UPDATE_HMO_PCS),
    takeEvery(HMO_PCS_ACTIONS.DELETE_HMO_PCS, DELETE_HMO_PCS),
    takeEvery(HMO_PCS_ACTIONS.UPDATE_PAGINATION, UPDATE_PAGINATION),
    takeEvery(HMO_PCS_ACTIONS.GET_PCS_BY_INSURANCE_ID, GET_PCS_BY_INSURANCE_ID),
  ]);
}
