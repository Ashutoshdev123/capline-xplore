import { Helmet } from 'react-helmet-async';

import Analytics from 'src/sections/analytics/analytics-view';

import SplashCursor from './splash-cursoe';

export default function AnalyticsView() {
  return (
    <>
      <Helmet>
        <title> Analytics | Capline Xplore </title>
      </Helmet>
      <SplashCursor />
      <Analytics />
    </>
  );
}
