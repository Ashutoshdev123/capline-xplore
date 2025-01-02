import { toast } from 'react-toastify';
import { all, put, takeEvery } from 'redux-saga/effects';

// eslint-disable-next-line import/no-cycle
import { doApiCall } from '../helper';
import { USER_ACTIONS } from './action';
import { UserAPIService } from '../../services/user/user';

const userService = new UserAPIService();

export function* GET_ALL_USERS({ payload }) {
  const response = yield doApiCall(userService.getAllUsers, payload, USER_ACTIONS.SET_STATE);
  if (response.success) {
    const {
      data,
      meta: { pagination },
    } = response;
    yield put({
      type: USER_ACTIONS.SET_STATE,
      payload: {
        allUsers: data,
        pagination,
      },
    });
  }
}

export function* UPDATE_PAGINATION({ payload }) {
  yield put({
    type: USER_ACTIONS.SET_STATE,
    payload: {
      pagination: {
        currentPage: payload.pagination.currentPage,
        perPage: payload.pagination.perPage,
        total: payload.pagination.total,
      },
    },
  });
}

export function* CREATE_USER({ payload }) {
  const response = yield doApiCall(userService.createUser, payload, USER_ACTIONS.SET_STATE);

  if (response.success) {
    const { data } = response;
    yield put({
      type: USER_ACTIONS.SET_STATE,
      payload: {
        ...data,
      },
    });

    toast.success('User added successfull', {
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

export function* GET_USER_BY_ID({ payload }) {
  const response = yield doApiCall(userService.getUserById, payload, USER_ACTIONS.SET_STATE);
  if (response.success) {
    const { data } = response;
    yield put({
      type: USER_ACTIONS.SET_STATE,
      payload: {
        userData: data,
      },
    });
  }
}

export function* UPDATE_USER({ payload }) {
  const response = yield doApiCall(userService.updatepassword, payload, USER_ACTIONS.SET_STATE);
  const response = yield doApiCall(userService.updateUser, payload, USER_ACTIONS.SET_STATE);
  if (response.success) {
    toast.success('Password update successfull', {
      position: 'top-right',
      autoClose: '1000',
      hideProgressBar: false,
      closeButton: true,
      closeOnClick: true,
      draggable: false,
      progress: undefined,
      theme: 'colored',
    });
  } else {
    toast.error('Something went wrong!', {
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


export function* UPDATE_PASSWORD({ payload }) {
  try {
    const response = yield doApiCall(userService.updatepassword, payload, USER_ACTIONS.SET_STATE);
    if (response.success) {
      toast.success('Password updated successfully', { /* ... */ });
    } else {
      toast.error('Failed to update password.', { /* ... */ });
    }
  } catch (error) {
    toast.error('An unexpected error occurred.', { /* ... */ });
  }
  payload.cb();
}


export function* RESET_PASSWORD({ payload }) {
  try {
    const response = yield doApiCall(userService.resetPassword, payload, USER_ACTIONS.SET_STATE);
    
    if (response.success) {
      toast.success('Password reset successfully', {
        position: 'top-right',
        autoClose: 1000,
        hideProgressBar: false,
        closeButton: true,
        closeOnClick: true,
        draggable: false,
        progress: undefined,
        theme: 'colored',
      });
    } else {
      toast.error('Failed to reset password.', {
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
  } catch (error) {
    toast.error('An unexpected error occurred while resetting password.', {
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

  payload.cb();
}





export function* userSaga() {
  yield all([
    takeEvery(USER_ACTIONS.GET_ALL_USERS, GET_ALL_USERS),
    takeEvery(USER_ACTIONS.CREATE_USER, CREATE_USER),
    takeEvery(USER_ACTIONS.GET_USER_BY_ID, GET_USER_BY_ID),
    takeEvery(USER_ACTIONS.UPDATE_USER, UPDATE_USER),
    takeEvery(USER_ACTIONS.UPDATE_PAGINATION, UPDATE_PAGINATION),
    takeEvery(USER_ACTIONS.UPDATE_PASSWORD,UPDATE_PASSWORD),
    takeEvery(USER_ACTIONS.RESET_PASSWORD, RESET_PASSWORD), 
  ]);
}
