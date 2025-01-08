import { Helmet } from 'react-helmet-async';

import InsuranceView from 'src/sections/admin/insurance/insurance-view';

export default function Insurance() {
  return (
    <>
      <Helmet>
        <title> Insurance | Admin Dashboard </title>
      </Helmet>
      <InsuranceView />
    </>
  );
}
