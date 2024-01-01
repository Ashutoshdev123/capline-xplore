import { AUTH_ACTIONS } from './actions';

const authInitialState = {
  tokens: {
    accessToken: null,
    refreshToken: null,
  },
  user: {
    id: null,
    uuid: null,
    adminLoginId: null,
    name: null,
    email: null,
    profilePicture: null,
    mobileNumber: null,
    status: null,
    createdAt: null,
    updatedAt: null,
  },
  isAuthenticated: false,
  loading: false,
};

// eslint-disable-next-line default-param-last
export function authReducer(state = authInitialState, action) {
  switch (action.type) {
    case AUTH_ACTIONS.SET_STATE:
      return { ...state, ...action.payload };
    default:
      return authInitialState;
  }
}
