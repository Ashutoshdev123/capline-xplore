import store from 'store';
import { toast } from 'react-toastify';
import { all, put, takeEvery } from 'redux-saga/effects';

// eslint-disable-next-line import/no-cycle
import { history } from '../../main';
import { doApiCall } from '../helper';
import { AUTH_ACTIONS } from './actions';
import { AuthAPIService } from '../../services/auth/auth';
import { UserAPIService } from '../../services/user/user';

const authService = new AuthAPIService();
const userService = new UserAPIService();

export function* LOGIN({ payload }) {
  console.log('#SAGA ', payload);
  const response = yield doApiCall(authService.login, payload, AUTH_ACTIONS.SET_STATE);

  if (response.success) {
    const { data } = response;
    yield put({
      type: AUTH_ACTIONS.SET_STATE,
      payload: {
        ...data,
        isAuthenticated: true,
      },
    });

    store.set('accessToken', data.tokens.accessToken);
    store.set('refreshToken', data.tokens.refreshToken);
    store.set('isAuthenticated', true);

    history.push('/patient-search');

    toast.success('Login successful', {
      position: 'top-right',
      autoClose: 5000,
      hideProgressBar: true,
      closeButton: true,
      closeOnClick: true,
      draggable: false,
      progress: undefined,
      theme: 'colored',
    });
  } else {
    // Handle invalid credentials
    const errorMessage = response.error?.message || 'Invalid Credentials';
    if (response.error?.status === 404 && errorMessage === 'Invalid user credentials') {
      toast.error('Invalid Credentials', {
        position: 'top-right',
        autoClose: 5000,
        hideProgressBar: true,
        closeButton: true,
        closeOnClick: true,
        draggable: false,
        progress: undefined,
        theme: 'colored',
      });
    } else {
      // Handle other error cases if needed
      toast.error(errorMessage, {
        position: 'top-right',
        autoClose: 5000,
        hideProgressBar: true,
        closeButton: true,
        closeOnClick: true,
        draggable: false,
        progress: undefined,
        theme: 'colored',
      });
    }

    yield put({
      type: AUTH_ACTIONS.SET_STATE,
      payload: {
        isAuthenticated: false,
        error: errorMessage,
      },
    });
  }
}

export function* FORGOT_PASSWORD({ payload }) {
  console.log('#SAGA ', payload);
  const response = yield doApiCall(authService.forgotPassword, payload, AUTH_ACTIONS.SET_STATE);

  if (response.success) {
    const { data } = response;
    store.set('email', payload.body.email);
    payload.cb();
    history.push('/reset-password');

    toast.success(data?.message, {
      position: 'top-right',
      autoClose: 5000,
      hideProgressBar: true,
      closeButton: true,
      closeOnClick: true,
      draggable: false,
      progress: undefined,
      theme: 'colored',
    });
  } else {
    // Handle invalid credentials
    const errorMessage = response.error?.message || 'Something went wrong!';
    payload.cb();
    toast.error(errorMessage, {
      position: 'top-right',
      autoClose: 5000,
      hideProgressBar: true,
      closeButton: true,
      closeOnClick: true,
      draggable: false,
      progress: undefined,
      theme: 'colored',
    });
  }
}

export function* RESET_PASSWORD({ payload }) {
  const response = yield doApiCall(authService.resetPassword, payload, AUTH_ACTIONS.SET_STATE);

  if (response.success) {
    const { data } = response;
    store.remove('email');
    toast.success(data?.message, {
      position: 'top-right',
      autoClose: 5000,
      hideProgressBar: true,
      closeButton: true,
      closeOnClick: true,
      draggable: false,
      progress: undefined,
      theme: 'colored',
    });
    payload.cb();
    history.push('/');
  } else {
    // Handle invalid credentials
    const errorMessage = response.error?.message || 'Something went wrong!';
    payload.cb();
    toast.error(errorMessage, {
      position: 'top-right',
      autoClose: 5000,
      hideProgressBar: true,
      closeButton: true,
      closeOnClick: true,
      draggable: false,
      progress: undefined,
      theme: 'colored',
    });
  }
}
export function* RESEND_OTP({ payload }) {
  const response = yield doApiCall(authService.resendOtp, payload, AUTH_ACTIONS.SET_STATE);

  if (response.success) {
    const { data } = response;
    payload.onSuccess();
    toast.success(data?.message, {
      position: 'top-right',
      autoClose: 5000,
      hideProgressBar: true,
      closeButton: true,
      closeOnClick: true,
      draggable: false,
      progress: undefined,
      theme: 'colored',
    });
  } else {
    // Handle invalid credentials
    const errorMessage = response.error?.message || 'Something went wrong!';
    payload.onFailuer();
    toast.error(errorMessage, {
      position: 'top-right',
      autoClose: 5000,
      hideProgressBar: true,
      closeButton: true,
      closeOnClick: true,
      draggable: false,
      progress: undefined,
      theme: 'colored',
    });
  }
}

export function* CURRENT_USER({ payload }) {
  const response = yield doApiCall(userService.getSelfProfile, {}, AUTH_ACTIONS.SET_STATE);

  if (response.success) {
    const { data } = response;
    yield put({
      type: AUTH_ACTIONS.SET_STATE,
      payload: {
        tokens: {
          accessToken: store.get('accessToken'),
          refreshToken: store.get('refreshToken'),
        },
        userDetails: { ...data },
        isAuthenticated: true,
      },
    });
  } else {
    store.clearAll();
    yield put({
      type: AUTH_ACTIONS.SET_STATE,
      payload: {
        tokens: {
          accessToken: null,
          refreshToken: null,
        },
        user: {
          id: null,
          uuid: null,
          adminLoginId: null,
          name: null,
          email: null,
          profilePicture: null,
          mobileNumber: null,
          status: null,
          createdAt: null,
          updatedAt: null,
        },
        isAuthenticated: false,
        loading: false,
      },
    });
    history.push('/');
  }
}

export function* LOGOUT() {
  store.clearAll();
  yield put({
    type: AUTH_ACTIONS.SET_STATE,
    payload: {
      tokens: {
        accessToken: null,
        refreshToken: null,
      },
      user: {
        id: null,
        uuid: null,
        adminLoginId: null,
        name: null,
        email: null,
        profilePicture: null,
        mobileNumber: null,
        status: null,
        createdAt: null,
        updatedAt: null,
      },
      isAuthenticated: false,
      loading: false,
    },
  });
  history.push('/');
}

export function* authSaga() {
  yield all([
    takeEvery(AUTH_ACTIONS.LOGIN, LOGIN),
    takeEvery(AUTH_ACTIONS.LOGOUT, LOGOUT),
    takeEvery(AUTH_ACTIONS.CURRENT_USER, CURRENT_USER),
    takeEvery(AUTH_ACTIONS.FORGOT_PASSWORD, FORGOT_PASSWORD),
    takeEvery(AUTH_ACTIONS.RESET_PASSWORD, RESET_PASSWORD),
    takeEvery(AUTH_ACTIONS.RESEND_OTP, RESEND_OTP),
  ]);
}
