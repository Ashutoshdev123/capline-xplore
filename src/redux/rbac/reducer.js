import { RBAC_ACTIONS } from './action';

// ----------------------------------------------------------------------

const userInitialState = {
  data: [],
  roles: [],
  userData: {},
  permissions: [],
  rolePermissions: [],
  teamPermissions: [],
  teamAvailablePermissions: [],

  pagination: {
    currentPage: 1,
    totalPages: 1,
    perPage: 10,
    total: 0,
  },
};

// eslint-disable-next-line default-param-last
export function rbacReducer(state = userInitialState, action) {
  switch (action.type) {
    case RBAC_ACTIONS.SET_STATE:
      return { ...state, ...action.payload };
    default:
      return state;
  }
}
