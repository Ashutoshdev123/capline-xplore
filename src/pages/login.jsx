/* eslint-disable import/no-cycle */
import { Helmet } from 'react-helmet-async';

// import { LoginView } from 'src/sections/login';
import TemproryLoginView from 'src/sections/login/temp-login-view';

// import TemproryLoginView from 'src/sections/login/temp-login-view';

// ----------------------------------------------------------------------

export default function LoginPage() {
  return (
    <>
      <Helmet>
        <title> Login | Patient Dashboard </title>
      </Helmet>
      {/* <LoginView /> */}
      <TemproryLoginView />
      git
    </>
  );
}
