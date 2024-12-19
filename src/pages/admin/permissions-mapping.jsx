import { Helmet } from 'react-helmet-async';

import ModifyMappingView from 'src/sections/admin/rbac/modify-mapping-view';

export default function ModifyMapping() {
  return (
    <>
      <Helmet>
        <title> Rbac Permissions | Admin Dashboard </title>
      </Helmet>
      <ModifyMappingView />
    </>
  );
}
