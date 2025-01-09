import { Helmet } from 'react-helmet-async';

import HmoSeachView from 'src/sections/hmo/hmo-seacrh';

// ----------------------------------------------------------------------

export default function HmoFormPage() {
  return (
    <>
      <Helmet>
        <title> HMO IVF </title>
      </Helmet>

      <HmoSeachView />
    </>
  );
}
