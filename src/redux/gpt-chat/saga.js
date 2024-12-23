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

export function* SET_CHAT_DATA({ payload }) {
  if (payload && payload?.conversationId) {
    yield put({
      type: GPT_CHAT_ACTIONS.SET_STATE,
      payload: {
        aiChatData: { ...payload },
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

export function* CLEAR_CHAT_DATA({ payload }) {
  yield put({
    type: GPT_CHAT_ACTIONS.SET_STATE,
    payload: {
      aiChatData: {},
      messages: {},
    },
  });
}

export function* GET_CHAT_HISTORY() {
  const response = yield doApiCall(gptAPIService.getChatHistory, {}, GPT_CHAT_ACTIONS.SET_STATE);
  if (response.success) {
    const { data } = response;

    yield put({
      type: GPT_CHAT_ACTIONS.SET_STATE,
      payload: {
        history: [...data],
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

export function* GET_ALL_CONVERSATIONS({ payload }) {
  const response = yield doApiCall(
    gptAPIService.getAllConversations,
    payload,
    GPT_CHAT_ACTIONS.SET_STATE
  );
  if (response.success) {
    const {
      data,
      meta: { pagination },
    } = response;

    yield put({
      type: GPT_CHAT_ACTIONS.SET_STATE,
      payload: {
        allConversations: [...data],
        pagination,
      },
    });
  }
}

export function* GET_USER_MESSAGES({ payload }) {
  const response = yield doApiCall(
    gptAPIService.getUserMessages,
    payload,
    GPT_CHAT_ACTIONS.SET_STATE
  );

  if (response.success) {
    const { data } = response;
    if (payload.cb) payload.cb();
    yield put({
      type: GPT_CHAT_ACTIONS.SET_STATE,
      payload: {
        messages: { ...data },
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

    const newResponse =
      data?.assistantResponse === payload?.prevResponse
        ? `${payload?.prevResponse} `
        : data?.assistantResponse;

    yield put({
      type: GPT_CHAT_ACTIONS.SET_STATE,
      payload: {
        // aiChatConversation: [...payload.aiChatConversation, { ...data }],
        aiChatlastMessage: newResponse,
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

export function* UPDATE_PAGINATION({ payload }) {
  yield put({
    type: GPT_CHAT_ACTIONS.SET_STATE,
    payload: {
      pagination: {
        currentPage: payload.pagination.currentPage,
        perPage: payload.pagination.perPage,
        total: payload.pagination.total,
      },
    },
  });
}

export function* gptChatSaga() {
  yield all([
    takeEvery(GPT_CHAT_ACTIONS.GET_CONVARSATION_ID, GET_CONVARSATION_ID),
    takeEvery(GPT_CHAT_ACTIONS.GET_MESSAGE_BY_CONVERSATION_ID, GET_MESSAGE_BY_CONVERSATION_ID),
    takeEvery(GPT_CHAT_ACTIONS.GET_CHAT_HISTORY, GET_CHAT_HISTORY),
    takeEvery(GPT_CHAT_ACTIONS.GET_USER_MESSAGES, GET_USER_MESSAGES),
    takeEvery(GPT_CHAT_ACTIONS.SET_CHAT_DATA, SET_CHAT_DATA),
    takeEvery(GPT_CHAT_ACTIONS.CLEAR_CHAT_DATA, CLEAR_CHAT_DATA),
    takeEvery(GPT_CHAT_ACTIONS.GET_ALL_CONVERSATIONS, GET_ALL_CONVERSATIONS),
    takeEvery(GPT_CHAT_ACTIONS.UPDATE_PAGINATION, UPDATE_PAGINATION),
  ]);
}
