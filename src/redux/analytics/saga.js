import { all, put, takeEvery } from 'redux-saga/effects';

// eslint-disable-next-line import/no-cycle
import { doApiCall } from '../helper';
import { ANALYTICS_ACTION } from './actions';
import { AnalyticsAPIService } from '../../services/analytics/analytics';

const analyticservice = new AnalyticsAPIService();

export function* GET_ANALYTICS_DATA({ payload }) {
    try {
      const response = yield doApiCall(analyticservice.getAnalytics, payload, ANALYTICS_ACTION.SET_STATE);
  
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
  
  export function* DAILY_DETAILED_ANALYTICS({ payload }) {
    try {
      const response = yield doApiCall(analyticservice.getDailyDetailedAnalytics, payload, ANALYTICS_ACTION.SET_STATE);
  
      if (response.success) {
        yield put({
          type: ANALYTICS_ACTION.SET_STATE,
          payload: { dailyDetailedAnalytics: response.data },
        });
      }
    } catch (error) {
      console.error("Saga error:", error);
    }
  }
  
  export function* TOP_WORDS({ payload }) {
    try {
      const response = yield doApiCall(analyticservice.getTopWords, payload, ANALYTICS_ACTION.SET_STATE);
      if (response.success) {
        yield put({
          type: ANALYTICS_ACTION.SET_STATE,
          payload: { topWordsSearch: response.data },
        });
      }
    } catch (error) {
      console.error("Saga error:", error);
    }
  }
  
  export function* PERIOD_COMPARISON({ payload }) {
    try {
      const response = yield doApiCall(analyticservice.getPeriodComparison, payload, ANALYTICS_ACTION.SET_STATE);
      if (response.success) {
        yield put({
          type: ANALYTICS_ACTION.SET_STATE,
          payload: { periodComparison: response },
        });
      }
    } catch (error) {
      console.error("Saga error:", error);
    }
  }

export function* analyticsSaga() {
  yield all([
    takeEvery(ANALYTICS_ACTION.GET_ANALYTICS_DATA, GET_ANALYTICS_DATA),
    takeEvery(ANALYTICS_ACTION.DAILY_DETAILED_ANALYTICS, DAILY_DETAILED_ANALYTICS),
    takeEvery(ANALYTICS_ACTION.TOP_WORDS, TOP_WORDS),
    takeEvery(ANALYTICS_ACTION.PERIOD_COMPARISON, PERIOD_COMPARISON),
  ]);
}
