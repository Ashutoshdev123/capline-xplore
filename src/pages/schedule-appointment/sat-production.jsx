import { Helmet } from 'react-helmet-async';

import ScheduleAppointmentProduction from 'src/sections/schedule-appointment/sat-production';

export default function ScheduleAppointmentProductionPage() {
  return (
    <>
      <Helmet>
        <title> Schedule Appointment Tracker </title>
      </Helmet>
      <ScheduleAppointmentProduction />
    </>
  );
}
