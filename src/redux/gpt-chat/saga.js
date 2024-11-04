import { toast } from 'react-toastify';
import { all, put, takeEvery } from 'redux-saga/effects';

// eslint-disable-next-line import/no-cycle
import { doApiCall } from '../helper';
import { GPT_CHAT_ACTIONS } from './action';
import { GptAPIService } from '../../services/ai-chat/ai-chat';

const gptAPIService = new GptAPIService();

export function* GET_CONVARSATION_ID({ payload }) {
  const response = yield doApiCall(
    gptAPIService.getConversationId,
    payload,
    GPT_CHAT_ACTIONS.SET_STATE
  );

  if (response.success) {
    const { data } = response;

    yield put({
      type: GPT_CHAT_ACTIONS.SET_STATE,
      payload: {
        aiChatData: { ...data },
      },
    });
  } else {
    toast.warning('Something Went Wrong', {
      position: 'top-right',
      autoClose: '5000',
      hideProgressBar: true,
      closeButton: true,
      closeOnClick: true,
      draggable: false,
      progress: undefined,
      theme: 'colored',
    });
  }
}

export function* GET_MESSAGE_BY_CONVERSATION_ID({ payload }) {
  const response = yield doApiCall(
    gptAPIService.getMessageByConversationId,
    payload,
    GPT_CHAT_ACTIONS.SET_STATE
  );

  if (response.success) {
    const { data } = response;

    console.log(payload);

    yield put({
      type: GPT_CHAT_ACTIONS.SET_STATE,
      payload: {
        // aiChatConversation: [...payload.aiChatConversation, { ...data }],
        aiChatlastMessage: data?.assistantResponse,
      },
    });
  } else {
    toast.warning('Something Went Wrong', {
      position: 'top-right',
      autoClose: '5000',
      hideProgressBar: true,
      closeButton: true,
      closeOnClick: true,
      draggable: false,
      progress: undefined,
      theme: 'colored',
    });
  }
}

export function* gptChatSaga() {
  yield all([
    takeEvery(GPT_CHAT_ACTIONS.GET_CONVARSATION_ID, GET_CONVARSATION_ID),
    takeEvery(GPT_CHAT_ACTIONS.GET_MESSAGE_BY_CONVERSATION_ID, GET_MESSAGE_BY_CONVERSATION_ID),
  ]);
}
