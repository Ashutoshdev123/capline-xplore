/* eslint-disable import/no-unresolved */

import { INSURANCE_ACTIONS } from './action';

// ----------------------------------------------------------------------

const initialState = {
  insurances: [],
  insurance: {},
  pagination: {
    currentPage: 1,
    totalPages: 1,
    perPage: 10,
    total: 0,
  },
};

// eslint-disable-next-line default-param-last
export function insuranceReducer(state = initialState, action) {
  switch (action.type) {
    case INSURANCE_ACTIONS.SET_STATE:
      return { ...state, ...action.payload };
    default:
      return state;
  }
}
