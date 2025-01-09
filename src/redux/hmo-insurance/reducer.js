/* eslint-disable import/no-unresolved */

import { HMO_INSURANCE_ACTIONS } from './action';

// ----------------------------------------------------------------------

const initialState = {
  hmoInsurances: [],
  hmoInsurance: {},
  pagination: {
    currentPage: 1,
    totalPages: 1,
    perPage: 10,
    total: 0,
  },
};

// eslint-disable-next-line default-param-last
export function hmoInsuranceReducer(state = initialState, action) {
  switch (action.type) {
    case HMO_INSURANCE_ACTIONS.SET_STATE:
      return { ...state, ...action.payload };
    default:
      return state;
  }
}
