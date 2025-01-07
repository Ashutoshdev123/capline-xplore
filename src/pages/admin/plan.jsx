import { Helmet } from 'react-helmet-async';

import PlanView from 'src/sections/admin/plan/plan-view';

export default function Plan() {
  return (
    <>
      <Helmet>
        <title> Plan | Admin Dashboard </title>
      </Helmet>
      <PlanView />
    </>
  );
}
