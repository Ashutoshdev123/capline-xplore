import { all, put, takeEvery } from 'redux-saga/effects';

import { PitGtAPIService } from 'src/services/pit-guided-tool/pit-guided-tool-services';

// eslint-disable-next-line import/no-cycle
import { doApiCall } from '../helper';
import { PIT_GT_ACTIONS } from './action';

const pitGtAPIService = new PitGtAPIService();

export function* GET_SESSION({ payload }) {
  try {
    const response = yield doApiCall(
      pitGtAPIService.getAllSessions,
      payload,
      PIT_GT_ACTIONS.SET_STATE
    );

    if (response && response.success) {
      const {
        data,
        // pagination: { pagination },
      } = response;

      console.log('###dispatching data to redux:', data);

      yield put({
        type: PIT_GT_ACTIONS.SET_STATE,
        payload: {
          session: data.data, // Make sure this matches your reducer state key
          // pagination,
        },
      });
    }
  } catch (error) {
    console.error('Error in GET_SESSION saga:', error);
  }
}

export function* GET_RESPONSE_BY_SESSION({ payload }) {
  try {
    const servicePayload = {
      queryParams: {
        sessionId: payload.sessionId,
      },
    };

    const response = yield doApiCall(
      pitGtAPIService.getAllResponsesBySession,
      servicePayload,
      PIT_GT_ACTIONS.SET_STATE
    );

    if (response && response.success) {
      const { data } = response;
      yield put({
        type: PIT_GT_ACTIONS.SET_STATE,
        payload: {
          response: data.data,
          responseLoading: false,
        },
      });
    } else {
      // Handle API error response
      yield put({
        type: PIT_GT_ACTIONS.SET_STATE,
        payload: {
          responseLoading: false,
          error: response?.message || 'Failed to fetch responses',
        },
      });
    }
  } catch (error) {
    console.error('Error in GET_RESPONSE_BY_SESSION saga:', error);
  }
}
export function* UPDATE_PAGINATION({ payload }) {
  yield put({
    type: PIT_GT_ACTIONS.SET_STATE,
    payload: {
      pagination: {
        currentPage: payload.pagination.currentPage,
        perPage: payload.pagination.perPage,
        total: payload.pagination.total,
      },
    },
  });
}

export function* pitGtSaga() {
  yield all([
    takeEvery(PIT_GT_ACTIONS.GET_SESSION, GET_SESSION),
    takeEvery(PIT_GT_ACTIONS.GET_RESPONSE_BY_SESSION, GET_RESPONSE_BY_SESSION),
    takeEvery(PIT_GT_ACTIONS.UPDATE_PAGINATION, UPDATE_PAGINATION),
  ]);
}
