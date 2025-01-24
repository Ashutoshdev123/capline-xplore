import { toast } from 'react-toastify';
import { all, put, takeEvery } from 'redux-saga/effects';

import { CredentialingAPIService } from 'src/services/credentialing/credentialing.service';

// eslint-disable-next-line import/no-cycle
import { doApiCall } from '../helper';
import { CREDENTIALING_ACTIONS } from './action';

const credentialingService = new CredentialingAPIService();

export function* GET_ALL_CLIENTS({ payload }) {
  const response = yield doApiCall(
    credentialingService.getClients,
    payload,
    CREDENTIALING_ACTIONS.SET_STATE
  );
  if (response.success) {
    const {
      data,
      meta: { pagination },
    } = response;
    yield put({
      type: CREDENTIALING_ACTIONS.SET_STATE,
      payload: {
        clients: data,
        pagination,
      },
    });
  }
}

export function* GET_CLIENT_BY_ID({ payload }) {
  const response = yield doApiCall(
    credentialingService.getClientById,
    payload,
    CREDENTIALING_ACTIONS.SET_STATE
  );
  if (response.success) {
    const { data } = response;
    yield put({
      type: CREDENTIALING_ACTIONS.SET_STATE,
      payload: {
        client: data,
      },
    });
  }
}

export function* GET_AGENTS({ payload }) {
  const response = yield doApiCall(
    credentialingService.getAgentsList,
    payload,
    CREDENTIALING_ACTIONS.SET_STATE
  );
  if (response.success) {
    const { data } = response;
    yield put({
      type: CREDENTIALING_ACTIONS.SET_STATE,
      payload: {
        agents: data,
      },
    });
  }
}
export function* SEND_REPORT({ payload }) {
  const response = yield doApiCall(
    credentialingService.sendReports,
    payload,
    CREDENTIALING_ACTIONS.SET_STATE
  );
  if (response.success) {
    toast.success('Report Sent Successfully');
    payload.cb();
  } else {
    toast.error('Something went wrong! Please Try Again');
  }
}

export function* CREATE_CLIENT({ payload }) {
  const response = yield doApiCall(
    credentialingService.createClient,
    payload,
    CREDENTIALING_ACTIONS.SET_STATE
  );
  if (response.success) {
    toast.success('Client Created successfully');
    payload.onSuccess();
  } else {
    payload.onFailure();
  }
}

export function* UPDATE_CLIENT({ payload }) {
  const response = yield doApiCall(
    credentialingService.updateClient,
    payload,
    CREDENTIALING_ACTIONS.SET_STATE
  );
  if (response.success) {
    toast.success('Client Updated successfully');
    payload.onSuccess();
  } else {
    payload.onFailure();
    toast.error('Unable to update the client');
  }
}
export function* DELETE_CLIENT({ payload }) {
  const response = yield doApiCall(
    credentialingService.deleteClient,
    payload,
    CREDENTIALING_ACTIONS.SET_STATE
  );
  if (response.success) {
    toast.success('Client Deleted successfully');
    payload.onSuccess();
  } else {
    toast.error('Unable to delete the client');
  }
}

export function* UPDATE_PAGINATION({ payload }) {
  yield put({
    type: CREDENTIALING_ACTIONS.SET_STATE,
    payload: {
      pagination: {
        currentPage: payload.pagination.currentPage,
        perPage: payload.pagination.perPage,
        total: payload.pagination.total,
      },
    },
  });
}

export function* credentialingSaga() {
  yield all([
    takeEvery(CREDENTIALING_ACTIONS.GET_ALL_CLIENTS, GET_ALL_CLIENTS),
    takeEvery(CREDENTIALING_ACTIONS.GET_CLIENT_BY_ID, GET_CLIENT_BY_ID),
    takeEvery(CREDENTIALING_ACTIONS.GET_AGENTS, GET_AGENTS),
    takeEvery(CREDENTIALING_ACTIONS.CREATE_CLIENT, CREATE_CLIENT),
    takeEvery(CREDENTIALING_ACTIONS.UPDATE_CLIENT, UPDATE_CLIENT),
    takeEvery(CREDENTIALING_ACTIONS.DELETE_CLIENT, DELETE_CLIENT),
    takeEvery(CREDENTIALING_ACTIONS.SEND_REPORT, SEND_REPORT),
    takeEvery(CREDENTIALING_ACTIONS.UPDATE_PAGINATION, UPDATE_PAGINATION),
  ]);
}
