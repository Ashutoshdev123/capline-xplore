/* eslint-disable import/no-unresolved */

import { USER_ACTIONS } from './action';

// ----------------------------------------------------------------------

const userInitialState = {
  data: [],
  allUsers: [],
  userData: {},
  pagination: {
    currentPage: 1,
    totalPages: 1,
    perPage: 10,
    total: 0,
  },
};

// eslint-disable-next-line default-param-last
export function userReducer(state = userInitialState, action) {
  switch (action.type) {
    case USER_ACTIONS.SET_STATE:
      return { ...state, ...action.payload };
    default:
      return state;
  }
}
