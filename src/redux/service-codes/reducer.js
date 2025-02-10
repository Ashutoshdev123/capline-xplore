/* eslint-disable import/no-unresolved */

import { SERVICE_CODE_ACTIONS } from './action';

// ----------------------------------------------------------------------

const initialState = {
  serviceCodes: [],
  importPreview: [],
  plan: {},
  pagination: {
    currentPage: 1,
    totalPages: 1,
    perPage: 10,
    total: 0,
  },
};

// eslint-disable-next-line default-param-last
export function serviceCodeReducer(state = initialState, action) {
  switch (action.type) {
    case SERVICE_CODE_ACTIONS.SET_STATE:
      return { ...state, ...action.payload };
    default:
      return state;
  }
}
