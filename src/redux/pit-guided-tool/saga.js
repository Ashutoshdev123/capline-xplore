/* eslint-disable no-unused-vars */
import { toast } from 'react-toastify';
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
export function* CREATE_GT_PATIENT({ payload }) {
  try {
    yield put({
      type: PIT_GT_ACTIONS.SET_STATE,
      payload: { loading: true, error: null },
    });

    const response = yield doApiCall(
      pitGtAPIService.createGtPatient,
      payload,
      PIT_GT_ACTIONS.SET_STATE
    );

    if (response && response.success) {
      toast.success('Patient updated successfully');
      yield put({
        type: PIT_GT_ACTIONS.SET_STATE,
        payload: { loading: false },
      });
      console.log('###CREATE_GT_PATIENT response data:', response.data);
      payload.onSuccess?.(response.data);
    } else {
      toast.error(response?.message || 'Failed to update Patient');
      yield put({
        type: PIT_GT_ACTIONS.SET_STATE,
        payload: {
          loading: false,
          error: response?.message || 'Failed to update Patient',
        },
      });
      payload.onFailure?.();
    }
  } catch (error) {
    console.error('Error in CREATE_GT_PATIENT saga:', error);
    toast.error(error.message || 'An unexpected error occurred');
    yield put({
      type: PIT_GT_ACTIONS.SET_STATE,
      payload: {
        loading: false,
        error: error.message || 'An unexpected error occurred',
      },
    });
    payload.onFailure?.();
  }
}

export function* SUBMIT_RESPONSE({ payload }) {
  try {
    yield put({
      type: PIT_GT_ACTIONS.SET_STATE,
      payload: { submittingResponse: true, error: null },
    });

    const { sessionId, questionId, optionId, textResponse, onSuccess, onFailure, ...rest } =
      payload;

    // Create the request payload
    const requestPayload = { sessionId, questionId };
    if (optionId) {
      requestPayload.optionId = optionId;
    } else if (textResponse !== undefined) {
      requestPayload.textResponse = textResponse;
    }

    const response = yield doApiCall(
      pitGtAPIService.submitResponse,
      requestPayload,
      PIT_GT_ACTIONS.SET_STATE
    );

    if (response && response.success) {
      toast.success('###Response submitted successfully');
      yield put({
        type: PIT_GT_ACTIONS.SET_STATE,
        payload: {
          submittingResponse: false,
        },
      });

      // Pass the full response to onSuccess
      console.log('###SUBMIT_RESPONSE saga response:', response);
      payload.onSuccess?.(response);
    } else {
      toast.error(response?.message || 'Failed to submit response');
      yield put({
        type: PIT_GT_ACTIONS.SET_STATE,
        payload: {
          submittingResponse: false,
          error: response?.message || 'Failed to submit response',
        },
      });
      payload.onFailure?.();
    }
  } catch (error) {
    console.error('###Error in SUBMIT_RESPONSE saga:', error);
    toast.error(error.message || 'An unexpected error occurred');
    yield put({
      type: PIT_GT_ACTIONS.SET_STATE,
      payload: {
        submittingResponse: false,
        error: error.message || 'An unexpected error occurred',
      },
    });
    payload.onFailure?.();
  }
}

export function* CREATE_SESSION({ payload }) {
  try {
    yield put({
      type: PIT_GT_ACTIONS.SET_STATE,
      payload: { creatingSession: true, error: null },
    });

    const response = yield doApiCall(
      pitGtAPIService.createSession,
      payload,
      PIT_GT_ACTIONS.SET_STATE
    );

    if (response && response.success) {
      toast.success('Session created successfully');
      yield put({
        type: PIT_GT_ACTIONS.SET_STATE,
        payload: {
          creatingSession: false,
          // Optionally update the sessions list or current session
          // session: [...state.session, response.data]
        },
      });
      payload.onSuccess?.(response.data);
    } else {
      toast.error(response?.message || 'Failed to create session');
      yield put({
        type: PIT_GT_ACTIONS.SET_STATE,
        payload: {
          creatingSession: false,
          error: response?.message || 'Failed to create session',
        },
      });
      payload.onFailure?.();
    }
  } catch (error) {
    console.error('Error in CREATE_SESSION saga:', error);
    toast.error(error.message || 'An unexpected error occurred');
    yield put({
      type: PIT_GT_ACTIONS.SET_STATE,
      payload: {
        creatingSession: false,
        error: error.message || 'An unexpected error occurred',
      },
    });
    payload.onFailure?.();
  }
}

export function* ABORT_SESSION({ payload }) {
  try {
    yield put({
      type: PIT_GT_ACTIONS.SET_STATE,
      payload: { abortingSession: true, error: null },
    });

    const response = yield doApiCall(
      pitGtAPIService.abortSession,
      payload,
      PIT_GT_ACTIONS.SET_STATE
    );

    if (response && response.success) {
      toast.success('Session aborted successfully');
      yield put({
        type: PIT_GT_ACTIONS.SET_STATE,
        payload: {
          abortingSession: false,
          // Update session status if needed
        },
      });
      payload.onSuccess?.();
    } else {
      toast.error(response?.message || 'Failed to abort session');
      yield put({
        type: PIT_GT_ACTIONS.SET_STATE,
        payload: {
          abortingSession: false,
          error: response?.message || 'Failed to abort session',
        },
      });
      payload.onFailure?.();
    }
  } catch (error) {
    console.error('Error in ABORT_SESSION saga:', error);
    toast.error(error.message || 'An unexpected error occurred');
    yield put({
      type: PIT_GT_ACTIONS.SET_STATE,
      payload: {
        abortingSession: false,
        error: error.message || 'An unexpected error occurred',
      },
    });
    payload.onFailure?.();
  }
}

export function* COMPLETE_SESSION({ payload }) {
  try {
    yield put({
      type: PIT_GT_ACTIONS.SET_STATE,
      payload: { completingSession: true, error: null },
    });

    const response = yield doApiCall(
      pitGtAPIService.completeSession,
      payload,
      PIT_GT_ACTIONS.SET_STATE
    );

    if (response && response.success) {
      toast.success('Session completed successfully');
      yield put({
        type: PIT_GT_ACTIONS.SET_STATE,
        payload: {
          completingSession: false,
          // Update session status if needed
        },
      });
      payload.onSuccess?.();
    } else {
      toast.error(response?.message || 'Failed to complete session');
      yield put({
        type: PIT_GT_ACTIONS.SET_STATE,
        payload: {
          completingSession: false,
          error: response?.message || 'Failed to complete session',
        },
      });
      payload.onFailure?.();
    }
  } catch (error) {
    console.error('Error in COMPLETE_SESSION saga:', error);
    toast.error(error.message || 'An unexpected error occurred');
    yield put({
      type: PIT_GT_ACTIONS.SET_STATE,
      payload: {
        completingSession: false,
        error: error.message || 'An unexpected error occurred',
      },
    });
    payload.onFailure?.();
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
    takeEvery(PIT_GT_ACTIONS.CREATE_GT_PATIENT, CREATE_GT_PATIENT),
    takeEvery(PIT_GT_ACTIONS.UPDATE_PAGINATION, UPDATE_PAGINATION),
    takeEvery(PIT_GT_ACTIONS.SUBMIT_RESPONSE, SUBMIT_RESPONSE),
    takeEvery(PIT_GT_ACTIONS.CREATE_SESSION, CREATE_SESSION),
    takeEvery(PIT_GT_ACTIONS.ABORT_SESSION, ABORT_SESSION),
    takeEvery(PIT_GT_ACTIONS.COMPLETE_SESSION, COMPLETE_SESSION),
  ]);
}
