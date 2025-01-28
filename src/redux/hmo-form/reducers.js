import { HMO_FORM_ACTIONS } from './actions';

const sheetInitialState = {
  hmoInsuranceDropDownData: [],
  pcsDropDownData: [],
  hmoIvData: [],
  providerData: null,
  pagination: {
    currentPage: 0,
    totalPages: 1,
    perPage: 1,
    total: 1,
  },
  ruleEngineResults: null,
  loading: false,
};

export function hmoFormReducer(state = sheetInitialState, action) {
  switch (action.type) {
    case HMO_FORM_ACTIONS.SET_STATE:
      return { ...state, ...action.payload };
    default:
      return state;
  }
}
