import { ALIAS_ACTIONS } from './action';

const aliasInitialState = {
  aliases: [],
  userAliases: [],
  alias: {},
  permissions: [],
  pagination: {
    currentPage: 1,
    totalPages: 1,
    perPage: 10,
    total: 0,
  },
};

export function aliasReducer(state = aliasInitialState, action) {
  switch (action.type) {
    case ALIAS_ACTIONS.SET_STATE:
      return { ...state, ...action.payload };
    default:
      return state;
  }
}
