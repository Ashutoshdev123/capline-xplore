import { Helmet } from 'react-helmet-async';

import UsersView from 'src/sections/admin/users/users-view';

export default function Users() {
  return (
    <>
      <Helmet>
        <title> Users | Admin Dashboard </title>
      </Helmet>
      <UsersView />
    </>
  );
}
