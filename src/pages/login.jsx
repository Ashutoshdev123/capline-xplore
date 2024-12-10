/* eslint-disable import/no-cycle */
import { Helmet } from 'react-helmet-async';

import { LoginView } from 'src/sections/login';

// ----------------------------------------------------------------------

export default function LoginPage() {
  return (
    <>
      <Helmet>
        <title> Login | Patient Dashboard </title>
      </Helmet>

      <LoginView />
    </>
  );
}
