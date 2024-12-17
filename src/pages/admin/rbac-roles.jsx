import { Helmet } from 'react-helmet-async';

import RbacRolesView from 'src/sections/admin/rbac/rbac-roles-view';

export default function RbacRole() {
  return (
    <>
      <Helmet>
        <title> Rbac Role | Admin Dashboard </title>
      </Helmet>
      <RbacRolesView />
    </>
  );
}
