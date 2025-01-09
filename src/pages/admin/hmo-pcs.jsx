import { Helmet } from 'react-helmet-async';

import HmoPcsView from 'src/sections/admin/hmo-pcs/hmo-pcs-view';

export default function HmoPcs() {
  return (
    <>
      <Helmet>
        <title> Hmo Pcs | Admin Dashboard </title>
      </Helmet>
      <HmoPcsView />
    </>
  );
}
