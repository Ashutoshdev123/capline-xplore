import { Helmet } from 'react-helmet-async';

import Support from 'src/sections/support/support-view';

export default function SupportView() {
  return (
    <>
      <Helmet>
        <title> Support | Capline Xplore </title>
      </Helmet>
      <Support />
    </>
  );
}
