import { toast } from 'react-toastify';
import { all, put, takeEvery } from 'redux-saga/effects';

import { RbacAPIService } from 'src/services/rbac/rbac';

// eslint-disable-next-line import/no-cycle
import { doApiCall } from '../helper';
import { RBAC_ACTIONS } from './action';

const rbacService = new RbacAPIService();

export function* GET_AVAILABLE_ROLES({ payload }) {
  const response = yield doApiCall(rbacService.getAvailableRoles, payload, RBAC_ACTIONS.SET_STATE);
  if (response.success) {
    const {
      data,
      meta: { pagination },
    } = response;
    yield put({
      type: RBAC_ACTIONS.SET_STATE,
      payload: {
        roles: data,
        pagination,
      },
    });
  }
}

export function* GET_ALL_PERMISSIONS({ payload }) {
  const response = yield doApiCall(rbacService.getAllPermissions, payload, RBAC_ACTIONS.SET_STATE);
  if (response.success) {
    const {
      data,
      meta: { pagination },
    } = response;
    yield put({
      type: RBAC_ACTIONS.SET_STATE,
      payload: {
        permissions: data,
        pagination,
      },
    });
  }
}

export function* CREATE_PERMISSION({ payload }) {
  const response = yield doApiCall(rbacService.createPermission, payload, RBAC_ACTIONS.SET_STATE);
  if (response.success) {
    toast.success('Permission added successfull', {
      position: 'top-right',
      autoClose: '1000',
      hideProgressBar: false,
      closeButton: true,
      closeOnClick: true,
      draggable: false,
      progress: undefined,
      theme: 'colored',
    });
  }
  payload.cb();
}

export function* CREATE_NEW_ROLE({ payload }) {
  const response = yield doApiCall(rbacService.createRole, payload, RBAC_ACTIONS.SET_STATE);
  if (response.success) {
    toast.success('Role Created successfully', {
      position: 'top-right',
      autoClose: '1000',
      hideProgressBar: false,
      closeButton: true,
      closeOnClick: true,
      draggable: false,
      progress: undefined,
      theme: 'colored',
    });
    payload.cb();
  }
}

export function* GET_TEAM_PERMISSIONS({ payload }) {
  const response = yield doApiCall(rbacService.getTeamPermissions, payload, RBAC_ACTIONS.SET_STATE);
  if (response.success) {
    yield put({
      type: RBAC_ACTIONS.SET_STATE,
      payload: {
        teamPermissions: response.data,
      },
    });
  }
}

export function* GET_TEAM_AVAILABLE_PERMISSIONS({ payload }) {
  const response = yield doApiCall(
    rbacService.getTeamAvailablePermissions,
    payload,
    RBAC_ACTIONS.SET_STATE
  );
  if (response.success) {
    yield put({
      type: RBAC_ACTIONS.SET_STATE,
      payload: {
        teamAvailablePermissions: response.data,
      },
    });
  }
}

export function* MODIFY_TEAM_MAPPINGS({ payload }) {
  const response = yield doApiCall(rbacService.modifyTeamMappings, payload, RBAC_ACTIONS.SET_STATE);
  if (response.success) {
    toast.success('Team permissions modified successfully', {
      position: 'top-right',
      autoClose: 1000,
      hideProgressBar: false,
      closeButton: true,
      closeOnClick: true,
      draggable: false,
      progress: undefined,
      theme: 'colored',
    });
  }
}

export function* UPDATE_PAGINATION({ payload }) {
  yield put({
    type: RBAC_ACTIONS.SET_STATE,
    payload: {
      pagination: {
        currentPage: payload.pagination.currentPage,
        perPage: payload.pagination.perPage,
        total: payload.pagination.total,
      },
    },
  });
}

export function* GET_PERMISSIONS_BY_ROLE_ID({ payload }) {
  const response = yield doApiCall(
    rbacService.getPermissionsByRoleId,
    payload,
    RBAC_ACTIONS.SET_STATE
  );
  if (response.success) {
    const { data } = response;
    yield put({
      type: RBAC_ACTIONS.SET_STATE,
      payload: {
        rolePermissions: data,
      },
    });
  }
}

export function* MODIFY_MAPPINGS({ payload }) {
  const response = yield doApiCall(rbacService.modifyMappings, payload, RBAC_ACTIONS.SET_STATE);
  if (response.success) {
    toast.success('Permissions modified successfully', {
      position: 'top-right',
      autoClose: '1000',
      hideProgressBar: false,
      closeButton: true,
      closeOnClick: true,
      draggable: false,
      progress: undefined,
      theme: 'colored',
    });
  }
}

export function* rbacSaga() {
  yield all([
    takeEvery(RBAC_ACTIONS.GET_AVAILABLE_ROLES, GET_AVAILABLE_ROLES),
    takeEvery(RBAC_ACTIONS.CREATE_NEW_ROLE, CREATE_NEW_ROLE),
    takeEvery(RBAC_ACTIONS.UPDATE_PAGINATION, UPDATE_PAGINATION),
    takeEvery(RBAC_ACTIONS.CREATE_PERMISSION, CREATE_PERMISSION), // NEED TO CHECK
    takeEvery(RBAC_ACTIONS.GET_ALL_PERMISSIONS, GET_ALL_PERMISSIONS),
    takeEvery(RBAC_ACTIONS.MODIFY_MAPPINGS, MODIFY_MAPPINGS),
    takeEvery(RBAC_ACTIONS.GET_PERMISSIONS_BY_ROLE_ID, GET_PERMISSIONS_BY_ROLE_ID),
    takeEvery(RBAC_ACTIONS.GET_TEAM_PERMISSIONS, GET_TEAM_PERMISSIONS),
    takeEvery(RBAC_ACTIONS.GET_TEAM_AVAILABLE_PERMISSIONS, GET_TEAM_AVAILABLE_PERMISSIONS),
    takeEvery(RBAC_ACTIONS.MODIFY_TEAM_MAPPINGS, MODIFY_TEAM_MAPPINGS),
  ]);
}
