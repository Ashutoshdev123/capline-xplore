import { Helmet } from 'react-helmet-async';

import UserAliasMappingView from 'src/sections/admin/rbac/user-alias-mapping-view';

export default function UserAliasMapping() {
  return (
    <>
      <Helmet>
        <title> User Alias Mapping | Admin Dashboard </title>
      </Helmet>

      <UserAliasMappingView />
    </>
  );
}
