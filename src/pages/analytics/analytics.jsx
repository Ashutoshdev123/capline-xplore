import { Helmet } from 'react-helmet-async';

import Analytics from 'src/sections/analytics/analytics-view';

export default function analytic() {
  return (
    <>
      <Helmet>
        <title> Rbac Permissions | Admin Dashboard </title>
      </Helmet>
      <Analytics />
    </>
  );
}
