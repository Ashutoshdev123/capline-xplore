/* eslint-disable arrow-body-style */

import qs from 'query-string';

import axiosClient from '../client/axios';
import { GPT_API_ROUTES } from './constants';

export class GptAPIService {
  constructor() {
    this.client = axiosClient;
  }

  getConversationId = async () => {
    return this.client.get(GPT_API_ROUTES.GET_CONVERSATION_ID);
  };

  getChatHistory = async () => {
    return this.client.get(GPT_API_ROUTES.GET_CHAT_HISTORY);
  };

  getUserMessages = async ({ queryParams }) => {
    return this.client.get(
      `${GPT_API_ROUTES.GET_USER_MESSAGES.replace(':id', queryParams?.conversationId || '')}`
    );
  };

  getMessageByConversationId = async ({ body }) => {
    return this.client.post(GPT_API_ROUTES.GET_CONVERSATION_ID, body);
  };

  getAllConversations = async ({ queryParams }) => {
    return this.client.get(`${GPT_API_ROUTES.GET_ALL_CONVERSATIONS}?${qs.stringify(queryParams)}`);
  };
}
