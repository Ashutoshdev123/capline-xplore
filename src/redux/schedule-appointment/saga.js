import { toast } from 'react-toastify';
import { all, put, takeEvery } from 'redux-saga/effects';

import { ScheduleAppointmentAPIService } from 'src/services/schedule-appointment/schedule-appointment-service';

// eslint-disable-next-line import/no-cycle
import { doApiCall } from '../helper';
import { SCHEDULE_APPOINTMENT_ACTIONS } from './action';

// Get All Appointments
const appointmentService = new ScheduleAppointmentAPIService();
export function* GET_ALL_APPOINTMENT({ payload }) {
  const response = yield doApiCall(
    appointmentService.getAppointment,
    payload,
    SCHEDULE_APPOINTMENT_ACTIONS.SET_STATE
  );

  if (response.success) {
    const {
      data,
      meta: { pagination },
    } = response;
    yield put({
      type: SCHEDULE_APPOINTMENT_ACTIONS.SET_STATE,
      payload: {
        appointments: data,
        pagination: {
          ...pagination,
          perPage: payload.queryParams.perPage, // Ensure perPage is set from the request
          currentPage: payload.queryParams.page, // Ensure currentPage is set from the request
        },
      },
    });
  }
}
// Get Appointments By Office And Date
export function* GET_APPOINTMENT_BY_OFFICE_AND_DATE({ payload }) {
  const response = yield doApiCall(
    appointmentService.getAppointmentByOfficeAndDate,
    payload,
    SCHEDULE_APPOINTMENT_ACTIONS.SET_STATE
  );
  if (response.success) {
    const {
      data,
      meta: { pagination },
    } = response;
    yield put({
      type: SCHEDULE_APPOINTMENT_ACTIONS.SET_STATE,
      payload: {
        appointmentsByOffice: data,
        pagination,
      },
    });
  }
}

// IV Team Section
export function* UPSERT_IV_TEAM_SECTION({ payload }) {
  const response = yield doApiCall(
    appointmentService.createIvTeamSection,
    payload,
    SCHEDULE_APPOINTMENT_ACTIONS.SET_STATE
  );
  if (response.success) {
    toast.success('IV Team Section updated successfully');
    payload.onSuccess?.();
  } else {
    toast.error('Failed to update IV Team Section');
    payload.onFailure?.();
  }
}

export function* GET_IV_TEAM_DETAILS({ payload }) {
  const response = yield doApiCall(
    appointmentService.getIvTeamDetails,
    payload,
    SCHEDULE_APPOINTMENT_ACTIONS.SET_STATE
  );
  if (response.success) {
    const { data } = response;
    yield put({
      type: SCHEDULE_APPOINTMENT_ACTIONS.SET_STATE,
      payload: {
        ivTeamDetails: data,
      },
    });
  }
}

// PIT Team Section
export function* UPSERT_PIT_TEAM_SECTION({ payload }) {
  const response = yield doApiCall(
    appointmentService.createPitTeamSection,
    payload,
    SCHEDULE_APPOINTMENT_ACTIONS.SET_STATE
  );
  if (response.success) {
    toast.success('PIT Team Section updated successfully');
    payload.onSuccess?.();
  } else {
    toast.error('Failed to update PIT Team Section');
    payload.onFailure?.();
  }
}

export function* GET_PIT_TEAM_DETAILS({ payload }) {
  const response = yield doApiCall(
    appointmentService.getPitTeamDetails,
    payload,
    SCHEDULE_APPOINTMENT_ACTIONS.SET_STATE
  );
  if (response.success) {
    const { data } = response;
    yield put({
      type: SCHEDULE_APPOINTMENT_ACTIONS.SET_STATE,
      payload: {
        pitTeamDetails: data,
      },
    });
  }
}
// Audit Team Section
export function* UPSERT_AUDIT_TEAM_SECTION({ payload }) {
  const response = yield doApiCall(
    appointmentService.createAuditTeamSection,
    payload,
    SCHEDULE_APPOINTMENT_ACTIONS.SET_STATE
  );
  if (response.success) {
    toast.success('Audit Team Section updated successfully');
    payload.onSuccess?.();
  } else {
    toast.error('Failed to update Audit Team Section');
    payload.onFailure?.();
  }
}

export function* GET_AUDIT_TEAM_DETAILS({ payload }) {
  const response = yield doApiCall(
    appointmentService.getAuditTeamDetails,
    payload,
    SCHEDULE_APPOINTMENT_ACTIONS.SET_STATE
  );
  if (response.success) {
    const { data } = response;
    yield put({
      type: SCHEDULE_APPOINTMENT_ACTIONS.SET_STATE,
      payload: {
        auditTeamDetails: data,
      },
    });
  }
}
export function* GET_IV_TEAM_PRODUCTION({ payload }) {
  try {
    // Set loading state
    yield put({
      type: SCHEDULE_APPOINTMENT_ACTIONS.SET_STATE,
      payload: { loading: true },
    });

    // Make API call
    const response = yield doApiCall(
      appointmentService.getIvUserProductionByOfficeAndDate,
      payload,
      SCHEDULE_APPOINTMENT_ACTIONS.SET_STATE
    );

    if (response.success) {
      const { data } = response;
      yield put({
        type: SCHEDULE_APPOINTMENT_ACTIONS.SET_STATE,
        payload: {
          ivTeamProduction: data,
          loading: false,
        },
      });
    } else {
      // Handle error
      yield put({
        type: SCHEDULE_APPOINTMENT_ACTIONS.SET_STATE,
        payload: { loading: false },
      });
    }
  } catch (error) {
    // Handle exception
    yield put({
      type: SCHEDULE_APPOINTMENT_ACTIONS.SET_STATE,
      payload: { loading: false },
    });
  } finally {
    payload.cb();
  }
}

export function* UPDATE_PAGINATION({ payload }) {
  yield put({
    type: SCHEDULE_APPOINTMENT_ACTIONS.SET_STATE,
    payload: {
      pagination: {
        currentPage: payload.pagination.currentPage,
        perPage: payload.pagination.perPage,
        total: payload.pagination.total,
      },
    },
  });
}

export function* scheduleAppointmentSaga() {
  yield all([
    takeEvery(SCHEDULE_APPOINTMENT_ACTIONS.GET_ALL_APPOINTMENT, GET_ALL_APPOINTMENT),
    takeEvery(
      SCHEDULE_APPOINTMENT_ACTIONS.GET_APPOINTMENT_BY_OFFICE_AND_DATE,
      GET_APPOINTMENT_BY_OFFICE_AND_DATE
    ),
    takeEvery(SCHEDULE_APPOINTMENT_ACTIONS.GET_IV_TEAM_DETAILS, GET_IV_TEAM_DETAILS),
    takeEvery(SCHEDULE_APPOINTMENT_ACTIONS.UPSERT_IV_TEAM_SECTION, UPSERT_IV_TEAM_SECTION),
    takeEvery(SCHEDULE_APPOINTMENT_ACTIONS.GET_PIT_TEAM_DETAILS, GET_PIT_TEAM_DETAILS),
    takeEvery(SCHEDULE_APPOINTMENT_ACTIONS.UPSERT_PIT_TEAM_SECTION, UPSERT_PIT_TEAM_SECTION),
    takeEvery(SCHEDULE_APPOINTMENT_ACTIONS.GET_AUDIT_TEAM_DETAILS, GET_AUDIT_TEAM_DETAILS),
    takeEvery(SCHEDULE_APPOINTMENT_ACTIONS.UPSERT_AUDIT_TEAM_SECTION, UPSERT_AUDIT_TEAM_SECTION),
    takeEvery(SCHEDULE_APPOINTMENT_ACTIONS.UPDATE_PAGINATION, UPDATE_PAGINATION),
    takeEvery(SCHEDULE_APPOINTMENT_ACTIONS.GET_IV_TEAM_PRODUCTION, GET_IV_TEAM_PRODUCTION),
  ]);
}
