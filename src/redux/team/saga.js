/* eslint-disable import/no-cycle */
import { toast } from 'react-toastify';
import { all, put, takeEvery } from 'redux-saga/effects';

import { TeamAPIService } from 'src/services/team/team';

import { doApiCall } from '../helper';
import { TEAM_ACTIONS } from './action';

const teamService = new TeamAPIService();

export function* GET_ALL_TEAMS({ payload }) {
  const response = yield doApiCall(teamService.getTeams, payload, TEAM_ACTIONS.SET_STATE);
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

export function* CREATE_TEAM({ payload }) {
  const response = yield doApiCall(teamService.createTeam, payload, TEAM_ACTIONS.SET_STATE);
  if (response.success) {
    toast.success('Team added successfully', {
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

export function* UPDATE_TEAM({ payload }) {
  const response = yield doApiCall(teamService.updateTeam, payload, TEAM_ACTIONS.SET_STATE);
  if (response.success) {
    toast.success('Team updated successfully', {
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
    toast.error('Failed to update team', {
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

export function* DELETE_TEAM({ payload }) {
  try {
    const response = yield doApiCall(teamService.deleteTeam, payload, TEAM_ACTIONS.SET_STATE);

    if (response.success) {
      toast.success('Team deleted successfully', {
        position: 'top-right',
        autoClose: 1000,
        hideProgressBar: false,
        closeButton: true,
        closeOnClick: true,
        draggable: false,
        progress: undefined,
        theme: 'colored',
      });

      payload.cb();
    } else {
      console.error('Failed to delete team:', response);
      toast.error('Failed to delete team', {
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
    console.error('Error occurred during team deletion:', error);
    toast.error('An error occurred while deleting the team', {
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

export function* teamSaga() {
  yield all([
    takeEvery(TEAM_ACTIONS.GET_ALL_TEAMS, GET_ALL_TEAMS),
    takeEvery(TEAM_ACTIONS.UPDATE_PAGINATION, UPDATE_PAGINATION),
    takeEvery(TEAM_ACTIONS.CREATE_TEAM, CREATE_TEAM),
    takeEvery(TEAM_ACTIONS.UPDATE_TEAM, UPDATE_TEAM),
    takeEvery(TEAM_ACTIONS.DELETE_TEAM, DELETE_TEAM),
  ]);
}
