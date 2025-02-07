// src/pages/admin/aliases.jsx
import { Helmet } from 'react-helmet-async';

import AliasesView from 'src/sections/admin/alias/alias-view';

export default function Aliases() {
  return (
    <>
      <Helmet>
        <title> Aliases | Admin Dashboard </title>
      </Helmet>
      <AliasesView />
    </>
  );
}
