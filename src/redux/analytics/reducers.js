import { ANALYTICS_ACTION } from './actions';

const authInitialState = {
  tokens: {
    accessToken: null,
    refreshToken: null,
  },
};

// eslint-disable-next-line default-param-last
export function authReducer(state = authInitialState, action) {
  switch (action.type) {
    case ANALYTICS_ACTION.SET_STATE:
      return { ...state, ...action.payload };
    default:
      return state;
  }
}
