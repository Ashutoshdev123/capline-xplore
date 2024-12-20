import { Helmet } from 'react-helmet-async';

import Analytics from 'src/sections/analytics/analytics-view';

export default function AnalyticsView() {
  return (
    <>
      <Helmet>
        <title> Analytics | Dashboard </title>
      </Helmet>
      <Analytics />
    </>
  );
}
