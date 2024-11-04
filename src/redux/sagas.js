import { all } from 'redux-saga/effects';

// eslint-disable-next-line import/no-cycle
import { authSaga } from './auth/saga';
import { patientSaga } from './patient/saga';
import { gptChatSaga } from './gpt-chat/saga';

export default function* rootSaga() {
  yield all([authSaga(), patientSaga(), gptChatSaga()]);
}
