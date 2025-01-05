import { Helmet } from 'react-helmet-async';

import CredentialingView from 'src/sections/credentialing/credentialing-view';

export default function Credentialing() {
  return (
    <>
      <Helmet>
        <title> Credentialing | Capline Xplore </title>
      </Helmet>
      <CredentialingView />
    </>
  );
}
