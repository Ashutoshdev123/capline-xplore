import { Helmet } from 'react-helmet-async';

import ForgotPasswordView from 'src/sections/forgot-password/forgot-password-view';

export default function ForgotPasswordPage() {
  return (
    <>
      <Helmet>
        <title> Forgot Password | Patient Dashboard </title>
      </Helmet>
      <ForgotPasswordView />
    </>
  );
}
