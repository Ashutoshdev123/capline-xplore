import { Helmet } from 'react-helmet-async';

import GTAdminView from 'src/sections/pit-guided-tool/pit-gt-admin';

// ----------------------------------------------------------------------

export default function GTAdmin() {
  return (
    <>
      <Helmet>
        <title> Guided Tool | Admmin </title>
      </Helmet>
      <GTAdminView />
    </>
  );
}
