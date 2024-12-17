import { Helmet } from 'react-helmet-async';

import RbacPermissionsView from 'src/sections/admin/rbac/rbac-permissions-view';

export default function RbacPermissions() {
  return (
    <>
      <Helmet>
        <title> Rbac Permissions | Admin Dashboard </title>
      </Helmet>
      <RbacPermissionsView />
    </>
  );
}
