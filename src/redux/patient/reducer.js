import { PATIENT_ACTIONS } from './action';

// ----------------------------------------------------------------------

const patientInitialState = {
  data: [],
  officeData: [],
  patientData: {},
  appointments: [],
  treatmentPlan: [],
  pagination: {
    currentPage: 0,
    totalPages: 1,
    perPage: 1,
    total: 1,
  },
};

// eslint-disable-next-line default-param-last
export function patientReducer(state = patientInitialState, action) {
  switch (action.type) {
    case PATIENT_ACTIONS.SET_STATE:
      return { ...state, ...action.payload };
    default:
      return state;
  }
}
