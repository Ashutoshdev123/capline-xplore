/* eslint-disable import/no-unresolved */

import { CREDENTIALING_ACTIONS } from './action';

// ----------------------------------------------------------------------

const initialState = {
  clients: [],
  agents: [],
  client: {},
  pagination: {
    currentPage: 1,
    totalPages: 1,
    perPage: 10,
    total: 0,
  },
};

// eslint-disable-next-line default-param-last
export function credentialingReducer(state = initialState, action) {
  switch (action.type) {
    case CREDENTIALING_ACTIONS.SET_STATE:
      return { ...state, ...action.payload };
    default:
      return state;
  }
}
