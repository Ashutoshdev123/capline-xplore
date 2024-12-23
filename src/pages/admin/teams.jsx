import { Helmet } from 'react-helmet-async';

import TeamsView from 'src/sections/admin/teams/teams-view';

export default function Teams() {
  return (
    <>
      <Helmet>
        <title> Teams | Admin Dashboard </title>
      </Helmet>
      <TeamsView />
    </>
  );
}
