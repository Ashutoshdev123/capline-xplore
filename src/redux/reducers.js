import { combineReducers } from 'redux';
import { connectRouter } from 'connected-react-router';

import { evReducer } from './ev/reducer';
import { userReducer } from './user/reducer';
import { rbacReducer } from './rbac/reducer';
import { teamReducer } from './team/reducer';
import { planReducer } from './plan/reducer';
import { authReducer } from './auth/reducers';
import { aliasReducer } from './alias/reducer';
import { hmoPcsReducer } from './hmo-pcs/reducer';
import { patientReducer } from './patient/reducer';
import { gptChatReducer } from './gpt-chat/reducer';
import { hmoFormReducer } from './hmo-form/reducers';
import { insuranceReducer } from './insurance/reducer';
import { analyticsReducer } from './analytics/reducers';
import { pitGtReducer } from './pit-guided-tool/reducer';
import { serviceCodeReducer } from './service-codes/reducer';
import { hmoInsuranceReducer } from './hmo-insurance/reducer';
import { credentialingReducer } from './credentialing/reducer';
import { hmoServiceCodeReducer } from './hmo-service-code/reducer';
import { scheduleAppointmentReducer } from './schedule-appointment/reducer';

export default (history) =>
  combineReducers({
    router: connectRouter(history),
    authReducer,
    patientReducer,
    gptChatReducer,
    userReducer,
    rbacReducer,
    hmoFormReducer,
    analyticsReducer,
    teamReducer,
    credentialingReducer,
    evReducer,
    insuranceReducer,
    planReducer,
    serviceCodeReducer,
    hmoPcsReducer,
    hmoInsuranceReducer,
    aliasReducer,
    hmoServiceCodeReducer,
    scheduleAppointmentReducer,
    pitGtReducer,
  });
