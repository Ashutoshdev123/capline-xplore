import { Helmet } from 'react-helmet-async';

import GTCallFlowView from 'src/sections/pit-guided-tool/pit-gt-call-flow';

// ----------------------------------------------------------------------

export default function GTCallFlow() {
  return (
    <>
      <Helmet>
        <title> Guided Tool | Call Flow </title>
      </Helmet>
      <GTCallFlowView />
    </>
  );
}
