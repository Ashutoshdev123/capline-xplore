import { Helmet } from 'react-helmet-async';

import ServiceCodesView from 'src/sections/admin/service-codes/service-codes-view';

export default function ServiceCodes() {
  return (
    <>
      <Helmet>
        <title> Service Codes | Admin Dashboard </title>
      </Helmet>
      <ServiceCodesView />
    </>
  );
}
