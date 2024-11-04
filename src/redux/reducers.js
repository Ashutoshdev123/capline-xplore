import { combineReducers } from 'redux';
import { connectRouter } from 'connected-react-router';

import { authReducer } from './auth/reducers';
import { patientReducer } from './patient/reducer';
import { gptChatReducer } from './gpt-chat/reducer';

export default (history) =>
  combineReducers({
    router: connectRouter(history),
    authReducer,
    patientReducer,
    gptChatReducer,
  });
