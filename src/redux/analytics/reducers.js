import { ANALYTICS_ACTION } from './actions';

const analyticsInitialState = {
  data: {
    gptChatsCount: 0,
    dailyPatientSearchCount: 0,
    weeklyPatientSearchCount: 0,
    currentActiveUsersCount: 0,
  },
  dailyDetailedAnalytics: [],
  topWordsSearch: [],
  periodComparison:[],           
};

export function analyticsReducer(state = analyticsInitialState, action) {
  switch (action.type) {
    case ANALYTICS_ACTION.SET_STATE:
      return { ...state, ...action.payload };
    default:
      return state;
  }
}
