/* eslint-disable react/jsx-no-undef */
import { Helmet } from 'react-helmet-async';

import ResetPasswordView from 'src/sections/reset-password/reset-password-view';

export default function ResetPasswordPage() {
  return (
    <>
      <Helmet>
        <title> Reset Password | Patient Dashboard </title>
      </Helmet>
      <ResetPasswordView />
    </>
  );
}
