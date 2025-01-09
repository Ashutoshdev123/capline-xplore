import { Helmet } from 'react-helmet-async';

import HmoFormView from 'src/sections/hmo/hmo-form';

// ----------------------------------------------------------------------

export default function HmoFormPage() {
  return (
    <>
      <Helmet>
        <title> HMO IVF </title>
      </Helmet>

      <HmoFormView />
    </>
  );
}
