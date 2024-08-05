import { all } from 'redux-saga/effects';

// eslint-disable-next-line import/no-cycle
import { authSaga } from './auth/saga';
import { patientSaga } from './patient/saga';

export default function* rootSaga() {
  yield all([authSaga(), patientSaga()]);
}
