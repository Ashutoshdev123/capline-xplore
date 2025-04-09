import { toast } from 'react-toastify';
import { all, put, takeEvery } from 'redux-saga/effects';

import { PlanAPIService } from 'src/services/plan/plan.service';

// eslint-disable-next-line import/no-cycle
import { doApiCall } from '../helper';
import { PLAN_ACTIONS } from './action';

const planService = new PlanAPIService();

export function* GET_ALL_PLANS({ payload }) {
  const response = yield doApiCall(planService.getPlans, payload, PLAN_ACTIONS.SET_STATE);
  console.log('### INSIDE SAGA');
  if (response.success) {
    const {
      data,
      meta: { pagination },
    } = response;
    yield put({
      type: PLAN_ACTIONS.SET_STATE,
      payload: {
        plans: data,
        pagination,
      },
    });
  }
}

export function* GET_PLAN_BY_ID({ payload }) {
  const response = yield doApiCall(planService.getPlanById, payload, PLAN_ACTIONS.SET_STATE);
  if (response.success) {
    const { data } = response;
    yield put({
      type: PLAN_ACTIONS.SET_STATE,
      payload: {
        plan: data,
      },
    });
  }
}

export function* GET_PLAN_BY_INSURANCE_ID({ payload }) {
  const response = yield doApiCall(planService.getPlanInsuranceId, payload, PLAN_ACTIONS.SET_STATE);
  if (response.success) {
    const {
      data: { plans },
    } = response;
    yield put({
      type: PLAN_ACTIONS.SET_STATE,
      payload: {
        plans,
      },
    });
  }
}


export function* CREATE_PLAN({ payload }) {
  const response = yield doApiCall(planService.createPlan, payload, PLAN_ACTIONS.SET_STATE);
  if (response.success) {
    if (response.data && response.data.status === 'duplicate') {
      if (payload.onDuplicate) {
        yield payload.onDuplicate(response.data);
      } else {
        toast.error('Duplicate plan detected, but no handler defined.');
      }
    } else {
      toast.success('Plan Created successfully');
      payload.onSuccess(response.data);
    }
  } else {
    payload.onFailure();
  }
}


export function* UPDATE_PLAN({ payload }) {
  const response = yield doApiCall(planService.updatePlan, payload, PLAN_ACTIONS.SET_STATE);
  if (response.success) {
    toast.success('Plan Updated successfully');
    payload.onSuccess();
  } else {
    payload.onFailure();
    toast.error('Unable to update the Plan');
  }
}

export function* DELETE_PLAN({ payload }) {
  const response = yield doApiCall(planService.deletePlan, payload, PLAN_ACTIONS.SET_STATE);
  if (response.success) {
    toast.success('Plan Deleted successfully');
    payload.onSuccess();
  } else {
    toast.error('Unable to delete the Plan');
  }
}

export function* UPDATE_PAGINATION({ payload }) {
  yield put({
    type: PLAN_ACTIONS.SET_STATE,
    payload: {
      pagination: {
        currentPage: payload.pagination.currentPage,
        perPage: payload.pagination.perPage,
        total: payload.pagination.total,
      },
    },
  });
}

export function* planSaga() {
  yield all([
    takeEvery(PLAN_ACTIONS.GET_ALL_PLANS, GET_ALL_PLANS),
    takeEvery(PLAN_ACTIONS.GET_PLAN_BY_ID, GET_PLAN_BY_ID),
    takeEvery(PLAN_ACTIONS.GET_PLAN_BY_INSURANCE_ID, GET_PLAN_BY_INSURANCE_ID),
    takeEvery(PLAN_ACTIONS.CREATE_PLAN, CREATE_PLAN),
    takeEvery(PLAN_ACTIONS.UPDATE_PLAN, UPDATE_PLAN),
    takeEvery(PLAN_ACTIONS.DELETE_PLAN, DELETE_PLAN),
    takeEvery(PLAN_ACTIONS.UPDATE_PAGINATION, UPDATE_PAGINATION),
  ]);
}
