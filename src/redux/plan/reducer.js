/* eslint-disable import/no-unresolved */

import { PLAN_ACTIONS } from './action';

// ----------------------------------------------------------------------

const initialState = {
  plans: [],
  plan: {},
  pagination: {
    currentPage: 1,
    totalPages: 1,
    perPage: 10,
    total: 0,
  },
};

// eslint-disable-next-line default-param-last
export function planReducer(state = initialState, action) {
  switch (action.type) {
    case PLAN_ACTIONS.SET_STATE:
      return { ...state, ...action.payload };
    default:
      return state;
  }
}
