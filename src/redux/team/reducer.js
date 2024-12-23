/* eslint-disable import/no-unresolved */

import { TEAM_ACTIONS } from './action';

// ----------------------------------------------------------------------

const teamInitialState = {
  data: [],
  teams: [],
  pagination: {
    currentPage: 1,
    totalPages: 1,
    perPage: 10,
    total: 0,
  },
};

// eslint-disable-next-line default-param-last
export function teamReducer(state = teamInitialState, action) {
  switch (action.type) {
    case TEAM_ACTIONS.SET_STATE:
      return { ...state, ...action.payload };
    default:
      return state;
  }
}
