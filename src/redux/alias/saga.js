/* eslint-disable import/no-cycle */
import { toast } from 'react-toastify';
import { all, put, takeEvery } from 'redux-saga/effects';

import { doApiCall } from '../helper';
import { ALIAS_ACTIONS } from './action';
import { AliasAPIService } from '../../services/alias/alias.service';

const aliasService = new AliasAPIService();

export function* GET_ALIASES({ payload }) {
  const response = yield doApiCall(aliasService.getAllAliases, payload, ALIAS_ACTIONS.SET_STATE);
  if (response.success) {
    const {
      data,
      meta: { pagination },
    } = response;
    yield put({
      type: ALIAS_ACTIONS.SET_STATE,
      payload: {
        aliases: data,
        pagination,
      },
    });
  }
}

export function* CREATE_ALIAS({ payload }) {
  const response = yield doApiCall(aliasService.createAlias, payload, ALIAS_ACTIONS.SET_STATE);
  if (response.success) {
    toast.success('Alias created successfully', {
      position: 'top-right',
      autoClose: 1000,
    });
  }
  payload.cb();
}

export function* UPDATE_ALIAS({ payload }) {
  const response = yield doApiCall(aliasService.updateAlias, payload, ALIAS_ACTIONS.SET_STATE);
  if (response.success) {
    toast.success('Alias updated successfully', {
      position: 'top-right',
      autoClose: 1000,
    });
  }
  payload.cb();
}

export function* DELETE_ALIAS({ payload }) {
  const response = yield doApiCall(aliasService.deleteAlias, payload, ALIAS_ACTIONS.SET_STATE);
  if (response.success) {
    toast.success('Alias Deleted successfully', {
      position: 'top-right',
      autoClose: 1000,
    });
  }
  payload.cb();
}

export function* ASSIGN_ALIAS({ payload }) {
  const response = yield doApiCall(aliasService.assignAlias, payload, ALIAS_ACTIONS.SET_STATE);
  if (response.success) {
    payload.onSuccess();
  } else {
    payload.onFailure();
  }
}

export function* ASSIGN_PERMISSIONS({ payload }) {
  const response = yield doApiCall(
    aliasService.assignPermissionToAlias,
    payload,
    ALIAS_ACTIONS.SET_STATE
  );
  if (response.success) {
    toast.success('Permissions Assigned successfully', {
      position: 'top-right',
      autoClose: 1000,
    });
    payload.onSuccess();
  } else {
    toast.error('Something went wrong!', {
      position: 'top-right',
      autoClose: 1000,
    });
    payload.onFailure();
  }
}

export function* GET_ALIAS_BY_USER_ID({ payload }) {
  const response = yield doApiCall(aliasService.getAliasByUserId, payload, ALIAS_ACTIONS.SET_STATE);
  if (response.success) {
    const { data } = response;
    yield put({
      type: ALIAS_ACTIONS.SET_STATE,
      payload: {
        userAliases: data,
      },
    });
  }
}

export function* GET_PERMISSIONS({ payload }) {
  const response = yield doApiCall(
    aliasService.getAliasPermissions,
    payload,
    ALIAS_ACTIONS.SET_STATE
  );
  if (response.success) {
    const { data } = response;
    yield put({
      type: ALIAS_ACTIONS.SET_STATE,
      payload: {
        permissions: data,
      },
    });
  }
}

export function* UPDATE_PAGINATION({ payload }) {
  yield put({
    type: ALIAS_ACTIONS.SET_STATE,
    payload: {
      pagination: {
        currentPage: payload.pagination.currentPage,
        perPage: payload.pagination.perPage,
        total: payload.pagination.total,
      },
    },
  });
}

export function* aliasSaga() {
  yield all([
    takeEvery(ALIAS_ACTIONS.GET_ALIASES, GET_ALIASES),
    takeEvery(ALIAS_ACTIONS.CREATE_ALIAS, CREATE_ALIAS),
    takeEvery(ALIAS_ACTIONS.UPDATE_ALIAS, UPDATE_ALIAS),
    takeEvery(ALIAS_ACTIONS.DELETE_ALIAS, DELETE_ALIAS),
    takeEvery(ALIAS_ACTIONS.UPDATE_PAGINATION, UPDATE_PAGINATION),

    takeEvery(ALIAS_ACTIONS.ASSIGN_ALIAS, ASSIGN_ALIAS),
    takeEvery(ALIAS_ACTIONS.ASSIGN_PERMISSIONS, ASSIGN_PERMISSIONS),
    takeEvery(ALIAS_ACTIONS.GET_ALIAS_BY_USER_ID, GET_ALIAS_BY_USER_ID),
    takeEvery(ALIAS_ACTIONS.GET_PERMISSIONS, GET_PERMISSIONS),
  ]);
}
