/* eslint-disable import/no-cycle */
import { useSelector } from 'react-redux';
import { Helmet } from 'react-helmet-async';

import { history } from 'src/main';

// import { LoginView } from 'src/sections/login';
import TemproryLoginView from 'src/sections/login/temp-login-view';

// import TemproryLoginView from 'src/sections/login/temp-login-view';

// ----------------------------------------------------------------------

export default function LoginPage() {
  const { isAuthenticated } = useSelector((reducers) => reducers.authReducer);
  if (isAuthenticated) return history.push('/analytics');
  return (
    <>
      <Helmet>
        <title> Login | Capline Xplore </title>
      </Helmet>
      {/* <LoginView /> */}
      <TemproryLoginView />
      git
    </>
  );
}
