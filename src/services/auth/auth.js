import axiosClient from '../client/axios';
import { AUTH_API_ROUTES } from './constants';

export class AuthAPIService {
  constructor() {
    this.client = axiosClient;
  }

  login = async ({ body }) => this.client.post(AUTH_API_ROUTES.LOGIN, body);

  forgotPassword = async ({ body }) => this.client.post(AUTH_API_ROUTES.FORGOT_PASSWORD, body);

  resetPassword = async ({ body }) => this.client.post(AUTH_API_ROUTES.RESET_PASSWORD, body);

  resendOtp = async ({ body }) => this.client.post(AUTH_API_ROUTES.RESEND_OTP, body);
}
