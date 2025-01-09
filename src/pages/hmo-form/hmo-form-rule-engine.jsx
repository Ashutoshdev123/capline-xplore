import { Helmet } from 'react-helmet-async';

import HmoRuleEngineView from 'src/sections/hmo/hmo-rule-enigne';

// ----------------------------------------------------------------------

export default function HmoFormRuleEngine() {
  return (
    <>
      <Helmet>
        <title> Rule Engine </title>
      </Helmet>

      <HmoRuleEngineView />
    </>
  );
}
