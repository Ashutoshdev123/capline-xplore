import { Helmet } from 'react-helmet-async';

import AliasPermissionsMappingView from 'src/sections/admin/rbac/alias-permissions-mapping-view';

export default function AliasPermissionsMapping() {
  return (
    <>
      <Helmet>
        <title> Alias Permissions Mapping | Admin Dashboard </title>
      </Helmet>

      <AliasPermissionsMappingView />
    </>
  );
}
