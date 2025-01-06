import { all } from 'redux-saga/effects';

// eslint-disable-next-line import/no-cycle
import { evSaga } from './ev/saga';
import { authSaga } from './auth/saga';
import { userSaga } from './user/saga';
import { rbacSaga } from './rbac/saga';
import { teamSaga } from './team/saga';
import { patientSaga } from './patient/saga';
import { gptChatSaga } from './gpt-chat/saga';
import { analyticsSaga } from './analytics/saga';
import { credentialingSaga } from './credentialing/saga';

export default function* rootSaga() {
  yield all([
    authSaga(),
    patientSaga(),
    gptChatSaga(),
    userSaga(),
    rbacSaga(),
    analyticsSaga(),
    teamSaga(),
    credentialingSaga(),
    evSaga(),
  ]);
}
