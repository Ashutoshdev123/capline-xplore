/* eslint-disable import/no-unresolved */

import { PIT_GT_ACTIONS } from './action';

// ----------------------------------------------------------------------

const initialState = {
  session: [],
  response: [],
  pagination: {
    currentPage: 1,
    totalPages: 1,
    perPage: 10,
    total: 0,
  },
  responseLoading: false,
  sessionLoading: false,
  submittingResponse: false,
  creatingSession: false,
  abortingSession: false,
  completingSession: false,
  error: null,
};

// eslint-disable-next-line default-param-last
export function pitGtReducer(state = initialState, action) {
  switch (action.type) {
    case PIT_GT_ACTIONS.SET_STATE:
      return { ...state, ...action.payload };
    default:
      return state;
  }
}
