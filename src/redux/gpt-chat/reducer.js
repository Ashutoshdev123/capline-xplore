import { GPT_CHAT_ACTIONS } from './action';

// ----------------------------------------------------------------------

const gptChatInitialState = {
  data: [],
  aiChatData: {},
  aiChatConversation: [],
  history: [],
  allConversations: [],
  messages: {},
  aiChatlastMessage: '',
  pagination: {
    currentPage: 0,
    totalPages: 1,
    perPage: 10,
    total: 0,
  },
};

// eslint-disable-next-line default-param-last
export function gptChatReducer(state = gptChatInitialState, action) {
  switch (action.type) {
    case GPT_CHAT_ACTIONS.SET_STATE:
      return { ...state, ...action.payload };
    default:
      return state;
  }
}
