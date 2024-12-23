import { Helmet } from 'react-helmet-async';

import ChatsView from 'src/sections/admin/chats/chats-view';

export default function Chats() {
  return (
    <>
      <Helmet>
        <title> Chats | Admin Dashboard </title>
      </Helmet>
      <ChatsView />
    </>
  );
}
