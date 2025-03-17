/* eslint-disable import/no-unresolved */

import { HMO_SERVICE_CODE_ACTIONS } from "./action";

// ----------------------------------------------------------------------

const initialState = {
  hmoserviceCodes: [],
  hmoimportPreview: [],
  pcs: {},
  pagination: {
    currentPage: 1,
    totalPages: 1,
    perPage: 10,
    total: 0,
  },
};

// eslint-disable-next-line default-param-last
export function hmoServiceCodeReducer(state = initialState, action) {
  switch (action.type) {
    case HMO_SERVICE_CODE_ACTIONS.SET_STATE:
      return { ...state, ...action.payload };
    default:
      return state;
  }
}
