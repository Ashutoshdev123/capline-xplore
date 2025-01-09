/* eslint-disable import/no-cycle */
import { all } from 'redux-saga/effects';

import { evSaga } from './ev/saga';
import { authSaga } from './auth/saga';
import { userSaga } from './user/saga';
import { rbacSaga } from './rbac/saga';
import { teamSaga } from './team/saga';
import { planSaga } from './plan/saga';
import { patientSaga } from './patient/saga';
import { gptChatSaga } from './gpt-chat/saga';
import { hmoFormSaga } from './hmo-form/saga';

export default function* rootSaga() {
  yield all([authSaga(), patientSaga(), gptChatSaga(), userSaga(), rbacSaga(), hmoFormSaga()]);
import { analyticsSaga } from './analytics/saga';
import { insuranceSaga } from './insurance/saga';
import { serviceCodeSaga } from './service-codes/saga';
import { credentialingSaga } from './credentialing/saga';

export default function* rootSaga() {
  yield all([
    planSaga(),
    authSaga(),
    patientSaga(),
    gptChatSaga(),
    userSaga(),
    rbacSaga(),
    analyticsSaga(),
    teamSaga(),
    credentialingSaga(),
    evSaga(),
    insuranceSaga(),
    serviceCodeSaga(),
  ]);
}
