import { Helmet } from 'react-helmet-async';

import ServiceCodesHmo from 'src/sections/admin/service-code-hmo/hmo-service-code';

export default function HmoServiceCodes() {
  return (
    <>
      <Helmet>
        <title> Hmo Service Codes | Admin Dashboard </title>
      </Helmet>
      <ServiceCodesHmo />
    </>
  );
}
