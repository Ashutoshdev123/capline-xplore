/* eslint-disable import/no-unresolved */

import { EV_ACTIONS } from './action';

// ----------------------------------------------------------------------

const initialState = {
  clients: [],
  client: {},
  pagination: {
    currentPage: 1,
    totalPages: 1,
    perPage: 10,
    total: 0,
  },
};

// eslint-disable-next-line default-param-last
export function evReducer(state = initialState, action) {
  switch (action.type) {
    case EV_ACTIONS.SET_STATE:
      return { ...state, ...action.payload };
    default:
      return state;
  }
}
