import { Helmet } from 'react-helmet-async';

import TeamMappingView from 'src/sections/admin/rbac/team-mapping-view';

export default function TeamPermissionsMapping() {
  return (
    <>
      <Helmet>
        <title> Team RBAC Permissions | Admin Dashboard </title>
      </Helmet>
      <TeamMappingView />
    </>
  );
}
