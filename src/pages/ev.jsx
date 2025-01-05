import { Helmet } from 'react-helmet-async';

import EvDashboardView from 'src/sections/ev/ev-dashboard-view';

export default function EvDashboard() {
  return (
    <>
      <Helmet>
        <title> Ev Dashboard | Capline Xplore </title>
      </Helmet>
      <EvDashboardView />
    </>
  );
}
