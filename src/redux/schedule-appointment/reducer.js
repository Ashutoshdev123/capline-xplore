/* eslint-disable import/no-unresolved */

import { SCHEDULE_APPOINTMENT_ACTIONS } from './action';

// ----------------------------------------------------------------------

const initialState = {
  appointments: [],
  appointmentsByOffice: [],
  ivTeamDetails: null,
  pitTeamDetails: null,
  auditTeamDetails: null,
  ivTeamProduction: null,
  pagination: {
    currentPage: 1,
    totalPages: 1,
    perPage: 10,
    total: 0,
  },
  loading: false,
  error: null,
};

// eslint-disable-next-line default-param-last
export function scheduleAppointmentReducer(state = initialState, action) {
  switch (action.type) {
    case SCHEDULE_APPOINTMENT_ACTIONS.SET_STATE:
      return { ...state, ...action.payload };
    case SCHEDULE_APPOINTMENT_ACTIONS.UPDATE_APPOINTMENT_DETAILS:
      return {
        ...state,
        appointments: state.appointments.map((appointment) =>
          appointment.esAppointmentId === action.payload.esAppointmentId
            ? { ...appointment, ...action.payload.details }
            : appointment
        ),
      };

    case SCHEDULE_APPOINTMENT_ACTIONS.UPDATE_APPOINTMENT_BY_OFFICE_DETAILS:
      return {
        ...state,
        appointmentsByOffice: state.appointmentsByOffice.map((appointment) =>
          appointment.esAppointmentId === action.payload.esAppointmentId
            ? { ...appointment, ...action.payload.details }
            : appointment
        ),
      };
    default:
      return state;
  }
}
