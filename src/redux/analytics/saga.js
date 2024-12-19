import { all, put, takeEvery } from 'redux-saga/effects';

// eslint-disable-next-line import/no-cycle
import { doApiCall } from '../helper';
import { ANALYTICS_ACTION } from './actions';
import { AnalyticsAPIService } from '../../services/analytics/analytics';

const analyticservice = new AnalyticsAPIService();

export function* GET_ANALYTICS_DATA({ payload }) {
    try {
      console.log("Saga payload:", payload);
      const response = yield doApiCall(analyticservice.getanalytics, payload, ANALYTICS_ACTION.SET_STATE);
      console.log("Saga response:", response);
  
      if (response.success) {
        yield put({
          type: ANALYTICS_ACTION.SET_STATE,
          payload: { data: response.data },
        });
      }
    } catch (error) {
      console.error("Saga error:", error);
    }
  }
  
  

export function* analyticsSaga() {
  yield all([
    takeEvery(ANALYTICS_ACTION.GET_ANALYTICS_DATA, GET_ANALYTICS_DATA)
  ]);
}
