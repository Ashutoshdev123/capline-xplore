import { all, put, takeEvery } from 'redux-saga/effects';

import { TeamAPIService } from 'src/services/team/user';

// eslint-disable-next-line import/no-cycle
import { doApiCall } from '../helper';
import { TEAM_ACTIONS } from './action';

const teamService = new TeamAPIService();

export function* GET_ALL_TEAMS({ payload }) {
  const response = yield doApiCall(teamService.getTeams, payload, TEAM_ACTIONS.SET_STATE);
  console.log(response);
  if (response.success) {
    const {
      data,
      meta: { pagination },
    } = response;
    yield put({
      type: TEAM_ACTIONS.SET_STATE,
      payload: {
        teams: data,
        pagination,
      },
    });
  }
}

export function* UPDATE_PAGINATION({ payload }) {
  yield put({
    type: TEAM_ACTIONS.SET_STATE,
    payload: {
      pagination: {
        currentPage: payload.pagination.currentPage,
        perPage: payload.pagination.perPage,
        total: payload.pagination.total,
      },
    },
  });
}

export function* teamSaga() {
  yield all([
    takeEvery(TEAM_ACTIONS.GET_ALL_TEAMS, GET_ALL_TEAMS),
    takeEvery(TEAM_ACTIONS.UPDATE_PAGINATION, UPDATE_PAGINATION),
  ]);
}
