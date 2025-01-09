import { Helmet } from 'react-helmet-async';

import HmoInsuranceView from 'src/sections/admin/hmo-insurance/hmo-insurance-view';

export default function HmoInsurance() {
  return (
    <>
      <Helmet>
        <title> Hmo Insurance | Admin Dashboard </title>
      </Helmet>
      <HmoInsuranceView />
    </>
  );
}
