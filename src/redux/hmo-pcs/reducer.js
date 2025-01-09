/* eslint-disable import/no-unresolved */

import { HMO_PCS_ACTIONS } from './action';

// ----------------------------------------------------------------------

const initialState = {
  hmoPcsList: [],
  hmoPcs: {},
  pagination: {
    currentPage: 1,
    totalPages: 1,
    perPage: 10,
    total: 0,
  },
};

// eslint-disable-next-line default-param-last
export function hmoPcsReducer(state = initialState, action) {
  switch (action.type) {
    case HMO_PCS_ACTIONS.SET_STATE:
      return { ...state, ...action.payload };
    default:
      return state;
  }
}
